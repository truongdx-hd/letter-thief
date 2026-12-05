import { NIGHTS } from './nights.js';
import { fillLootSlots, signReads, startHeist, takeHint, toggleLetter, tryGetaway } from './heist-rules.js';
import { PAY, bestTake, liveTake, takeOf } from './heist-take.js';
import { renderStreet } from './street-view.js';
import { headlinesOf, renderCaught, renderFrontPage, renderMorningEdition } from './morning-paper.js';
import { renderHowToPlay } from './how-to-play.js';
import { play, toggleMute } from './neon-sounds.js';

const stage = document.getElementById('stage');
const announcer = document.getElementById('announcer');
let nightIndex = 0;
let heist = startHeist(NIGHTS[0]);
let results = [];
let earlierTries = { alarms: 0, hints: 0 }; // slips on this street before being caught
let message = '';
let onStreet = false;

function show(screen) {
  onStreet = false;
  stage.replaceChildren(screen);
  stage.querySelector('[data-primary]')?.focus({ preventScroll: true });
}

function showRules(label = 'Back to the street') {
  show(renderHowToPlay(drawStreet, label));
}

function drawStreet() {
  const { sign = 0, letter = 0 } = document.activeElement?.dataset ?? {};
  onStreet = true;
  const { alarms, hints } = slipsTonight();
  const score = { take: liveTake(heist, alarms, hints), best: bestTake(heist.night) };
  stage.replaceChildren(renderStreet(heist, nightIndex + 1, NIGHTS.length, score, message, {
    onLetter: stealOrReturn, onGetaway: getaway, onHint: tipOff, onRules: () => showRules(),
  }));
  focusLetter(Number(sign), Number(letter));
}

function say(text) {
  message = text;
  announcer.textContent = text;
  drawStreet();
}

function beginNight(index) {
  earlierTries = { alarms: 0, hints: 0 };
  nightIndex = index;
  heist = startHeist(NIGHTS[index]);
  message = heist.night.brief;
}

function slipsTonight() {
  return { alarms: earlierTries.alarms + heist.alarms, hints: earlierTries.hints + heist.hints };
}

function retryNight() {
  const slips = slipsTonight();
  beginNight(nightIndex);
  earlierTries = slips;
  drawStreet();
}

function stealOrReturn(sign, letter) {
  const { kind, char } = toggleLetter(heist, sign, letter);
  const { loot, signs } = heist.night;
  play(kind === 'useless' || kind === 'enough' ? 'refused' : kind);
  const lifted = signs[sign].word.length - signReads(heist, sign).length;
  const bigLift = lifted > 1 ? ` Big lift: +$${PAY.bigLift} if it holds.` : '';
  say({
    stolen: `You pocket the ${char}. ${signs[sign].word} now reads ${signReads(heist, sign)}.${bigLift}`,
    returned: `You screw the ${char} back in.`,
    useless: `There is no ${char} in ${loot}. Leave it.`,
    enough: `You already have every ${char} you need. Put one back first.`,
  }[kind]);
}

function getaway() {
  const result = tryGetaway(heist);
  if (result.kind === 'incomplete') {
    play('refused');
    const missing = fillLootSlots(heist).flatMap((slot, i) => (slot ? [] : heist.night.loot[i]));
    return say(`Not yet. You still need ${missing.join(', ')}.`);
  }
  if (result.kind === 'escaped') {
    play('escaped');
    return publishMorning();
  }
  play('alarm');
  if (result.kind === 'caught') {
    return show(renderCaught(heist, retryNight));
  }
  const broken = result.broken.map((i) => signReads(heist, i) || 'an empty sign').join(' and ');
  return say(`ALARM! Nobody sells ${broken}. Fix the red signs.`);
}

function publishMorning() {
  const reads = heist.night.signs.map((_, i) => signReads(heist, i));
  const { street, loot } = heist.night;
  const { alarms, hints } = slipsTonight();
  results.push({
    street, loot, alarms, hints,
    take: takeOf(heist.night, reads, alarms, hints),
    best: bestTake(heist.night),
    headlines: headlinesOf(heist, reads),
  });
  const last = nightIndex === NIGHTS.length - 1;
  show(renderMorningEdition(results.at(-1), () => {
    if (last) return show(renderFrontPage(results, restart));
    beginNight(nightIndex + 1);
    return drawStreet();
  }, last ? 'Read the final edition' : `On to ${NIGHTS[nightIndex + 1].street}`));
}

function tipOff() {
  const hint = takeHint(heist);
  if (!hint) return say('A whisper: the street is ready. Run!');
  return say(hint.read === hint.word
    ? `A whisper: leave ${hint.word} alone.`
    : `A whisper: ${hint.word} could pass for ${hint.read}.`);
}

function restart() {
  results = [];
  beginNight(0);
  showRules('Start the first heist');
}

function focusLetter(sign, letter) {
  const row = stage.querySelectorAll(`[data-sign="${sign}"]`);
  row[Math.min(letter, row.length - 1)]?.focus({ preventScroll: true });
}

function moveFocus(key) {
  const { sign, letter } = document.activeElement?.dataset ?? {};
  if (sign === undefined) return focusLetter(0, 0);
  const signs = heist.night.signs;
  const columns = signs.length > 4 ? 3 : 2;
  let [s, l] = [Number(sign), Number(letter)];
  if (key === 'ArrowUp') s = s >= columns ? s - columns : s;
  if (key === 'ArrowDown') s = Math.min(s + columns, signs.length - 1);
  if (key === 'ArrowRight' && ++l >= signs[s].word.length) [s, l] = [(s + 1) % signs.length, 0];
  if (key === 'ArrowLeft' && --l < 0) {
    s = (s + signs.length - 1) % signs.length;
    l = signs[s].word.length - 1;
  }
  return focusLetter(s, l);
}

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (key === 'm') toggleMute();
  if (!onStreet) return;
  const onButton = document.activeElement?.matches('.small-button');
  if (key.startsWith('Arrow')) moveFocus(key);
  else if (key === 'Enter' && !onButton) { if (!event.repeat) getaway(); }
  else if (key === 'h') tipOff();
  else if (key === 'r') showRules();
  else return;
  event.preventDefault();
});

restart();
