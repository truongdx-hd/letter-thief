// The rules of one heist, with no drawing in them.
export const MAX_ALARMS = 3;

export function startHeist(night) {
  return { night, stolen: [], alarms: 0, hints: 0, tested: {}, status: 'stealing' };
}

export function isStolen(heist, sign, letter) {
  return heist.stolen.some((s) => s.sign === sign && s.letter === letter);
}

// What a sign says once its stolen letters are gone.
export function signReads(heist, sign) {
  return [...heist.night.signs[sign].word].filter((_, i) => !isStolen(heist, sign, i)).join('');
}

export function signIsTouched(heist, sign) {
  return heist.stolen.some((s) => s.sign === sign);
}

// Each loot slot holds the stolen letter that fills it, or null.
export function fillLootSlots(heist) {
  const spare = heist.stolen.map((s) => ({ ...s, char: heist.night.signs[s.sign].word[s.letter] }));
  return [...heist.night.loot].map((char) => {
    const at = spare.findIndex((s) => s.char === char);
    return at < 0 ? null : spare.splice(at, 1)[0];
  });
}

export function lootIsComplete(heist) {
  return fillLootSlots(heist).every(Boolean);
}

// Steal a letter, or screw it back in. Says what happened.
export function toggleLetter(heist, sign, letter) {
  const char = heist.night.signs[sign].word[letter];
  if (isStolen(heist, sign, letter)) {
    heist.stolen = heist.stolen.filter((s) => !(s.sign === sign && s.letter === letter));
    return { kind: 'returned', char };
  }
  if (!heist.night.loot.includes(char)) return { kind: 'useless', char };
  const open = [...heist.night.loot].some((c, i) => c === char && !fillLootSlots(heist)[i]);
  if (!open) return { kind: 'enough', char };
  heist.stolen.push({ sign, letter });
  return { kind: 'stolen', char };
}

// Run for it: every touched sign must still read as a real word.
export function tryGetaway(heist) {
  if (!lootIsComplete(heist)) return { kind: 'incomplete' };
  const broken = [];
  heist.night.signs.forEach((sign, i) => {
    if (!signIsTouched(heist, i)) return;
    const reads = signReads(heist, i);
    const real = reads in sign.reads;
    heist.tested[`${i}:${reads}`] = real;
    if (!real) broken.push(i);
  });
  if (!broken.length) {
    heist.status = 'escaped';
    return { kind: 'escaped' };
  }
  heist.alarms += 1;
  if (heist.alarms >= MAX_ALARMS) heist.status = 'caught';
  return { kind: heist.status === 'caught' ? 'caught' : 'alarm', broken };
}

// true or false once a getaway has tested this reading, undefined before.
export function knownVerdict(heist, sign) {
  return heist.tested[`${sign}:${signReads(heist, sign)}`];
}

// Every way to rob the street: one reading (or untouched) per sign.
export function findSolutions(night) {
  const found = [];
  const search = (sign, left, plan) => {
    if (sign === night.signs.length) {
      if (!left.length) found.push(plan);
      return;
    }
    const { word, reads } = night.signs[sign];
    for (const read of [word, ...Object.keys(reads)]) {
      const rest = takeAway(left, takeAway([...word], [...read]) ?? ['?']);
      if (rest) search(sign + 1, rest, [...plan, read]);
    }
  };
  search(0, [...night.loot], []);
  return found;
}

function takeAway(letters, gone) {
  const rest = [...letters];
  for (const char of gone) {
    const at = rest.indexOf(char);
    if (at < 0) return null;
    rest.splice(at, 1);
  }
  return rest;
}

// A tip-off names one sign that is not yet as the plan needs it.
export function takeHint(heist) {
  const plans = findSolutions(heist.night);
  const wrong = (plan) => plan.filter((read, i) => read !== signReads(heist, i)).length;
  const plan = plans.sort((a, b) => wrong(a) - wrong(b))[0];
  const sign = plan.findIndex((read, i) => read !== signReads(heist, i));
  if (sign < 0) return null;
  heist.hints += 1;
  return { sign, word: heist.night.signs[sign].word, read: plan[sign] };
}
