import test from 'node:test';
import assert from 'node:assert/strict';
import { NIGHTS } from '../game/src/nights.js';
import * as rules from '../game/src/heist-rules.js';

// Every string a sign can become by losing letters tonight's loot needs.
function possibleReads(word, loot) {
  const out = new Set();
  for (let mask = 1; mask < 1 << word.length; mask++) {
    const need = [...loot];
    const ok = [...word].every((c, i) => {
      if (!(mask >> i & 1)) return true;
      const at = need.indexOf(c);
      if (at < 0) return false;
      need.splice(at, 1);
      return true;
    });
    if (ok) out.add([...word].filter((_, i) => !(mask >> i & 1)).join(''));
  }
  return out;
}

for (const night of NIGHTS) {
  test(`${night.loot}: readings are reachable and the night is solvable`, () => {
    for (const { word, reads } of night.signs) {
      const possible = possibleReads(word, night.loot);
      for (const r of Object.keys(reads)) assert.ok(possible.has(r), `${word} cannot become ${r}`);
      if (process.env.LIST) console.log(night.loot, word, 'REFUSED:', [...possible].filter((r) => !(r in reads)).join(' '));
    }
    const plans = rules.findSolutions(night);
    if (process.env.LIST) console.log(night.loot, 'PLANS', plans.map((p) => p.join(' ')).join(' | '));
    assert.ok(plans.length > 0);
  });

  test(`${night.loot}: following hints from the start escapes`, () => {
    const heist = rules.startHeist(night);
    for (let hint; (hint = rules.takeHint(heist));) {
      const { word } = night.signs[hint.sign];
      let best;
      for (let mask = 0; mask < 1 << word.length; mask++) {
        if ([...word].filter((_, i) => !(mask >> i & 1)).join('') === hint.read) best = mask;
      }
      [...word].forEach((_, i) => {
        if (best >> i & 1) assert.equal(rules.toggleLetter(heist, hint.sign, i).kind, 'stolen');
      });
      assert.ok(heist.hints <= night.signs.length);
    }
    assert.equal(rules.tryGetaway(heist).kind, 'escaped');
  });
}

test('refusals, returns and alarms', () => {
  const heist = rules.startHeist(NIGHTS[0]); // PIE: COINS PRINTS BEARDS SPORTS
  assert.equal(rules.toggleLetter(heist, 0, 0).kind, 'useless');
  assert.equal(rules.tryGetaway(heist).kind, 'incomplete');
  assert.equal(heist.alarms, 0);
  rules.toggleLetter(heist, 1, 0);
  assert.equal(rules.toggleLetter(heist, 3, 1).kind, 'enough');
  rules.toggleLetter(heist, 0, 2);
  rules.toggleLetter(heist, 2, 1);
  assert.deepEqual(rules.tryGetaway(heist), { kind: 'alarm', broken: [1] });
  assert.equal(rules.knownVerdict(heist, 1), false);
  assert.equal(rules.knownVerdict(heist, 0), true);
  assert.equal(rules.toggleLetter(heist, 1, 0).kind, 'returned');
  rules.toggleLetter(heist, 3, 1);
  assert.equal(rules.tryGetaway(heist).kind, 'escaped');
});

test('three alarms and you are caught', () => {
  const heist = rules.startHeist(NIGHTS[0]);
  [[1, 0], [0, 2], [2, 1]].forEach(([s, l]) => rules.toggleLetter(heist, s, l));
  assert.equal(rules.tryGetaway(heist).kind, 'alarm');
  assert.equal(rules.tryGetaway(heist).kind, 'alarm');
  assert.equal(rules.tryGetaway(heist).kind, 'caught');
});

test('the take: big lifts, quiet signs, penalties and the best of each street', async () => {
  const { bestTake, liveTake } = await import('../game/src/heist-take.js');
  assert.equal(bestTake(NIGHTS[0]), 350);
  assert.equal(bestTake(NIGHTS[4]), 850);
  const heist = rules.startHeist(NIGHTS[0]);
  assert.equal(liveTake(heist, 0, 0), 0);
  rules.toggleLetter(heist, 0, 2);
  assert.equal(liveTake(heist, 0, 0), 250);
  assert.equal(liveTake(heist, 9, 0), 0);
});
