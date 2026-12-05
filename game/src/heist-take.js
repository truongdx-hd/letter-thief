// What a heist is worth: the score, and the best any plan for the street can reach.
import { fillLootSlots, findSolutions, knownVerdict, signReads } from './heist-rules.js';

export const PAY = { loot: 100, bigLift: 150, quiet: 50, alarm: 100, tip: 50 };

// Per sign: each letter beyond the first is a big lift, a sign left alone pays for quiet.
function signPay(lifted) {
  return lifted ? (lifted - 1) * PAY.bigLift : PAY.quiet;
}

const penalty = (alarms, hints) => alarms * PAY.alarm + hints * PAY.tip;

export function takeOf(night, reads, alarms = 0, hints = 0) {
  const lifted = night.signs.map(({ word }, i) => word.length - reads[i].length);
  const total = night.loot.length * PAY.loot + lifted.reduce((sum, n) => sum + signPay(n), 0);
  return Math.max(0, total - penalty(alarms, hints));
}

export function bestTake(night) {
  return Math.max(...findSolutions(night).map((plan) => takeOf(night, plan)));
}

// What the pockets are worth right now. A sign already caught out pays no big lift,
// and quiet signs only count once the thief has taken something.
export function liveTake(heist, alarms, hints) {
  if (!heist.stolen.length) return 0;
  const filled = fillLootSlots(heist).filter(Boolean).length;
  const bonus = heist.night.signs.reduce((sum, { word }, i) => {
    const lifted = word.length - signReads(heist, i).length;
    return sum + (lifted && knownVerdict(heist, i) === false ? 0 : signPay(lifted));
  }, 0);
  return Math.max(0, filled * PAY.loot + bonus - penalty(alarms, hints));
}
