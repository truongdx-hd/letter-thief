import { el } from './dom.js';
import { drawThief } from './thief-portrait.js';
import { MAX_ALARMS, fillLootSlots, isStolen, knownVerdict, lootIsComplete, signIsTouched, signReads } from './heist-rules.js';

// Draws the street during a heist: loot slots, shop signs, what each now reads.
export function renderStreet(heist, nightNumber, nightCount, score, message, actions) {
  return el('section.street', {},
    renderLootBar(heist, nightNumber, nightCount, score),
    renderRuleStrip(),
    el(`div.shops.shops-${heist.night.signs.length}`, {}, heist.night.signs.map((_, i) => renderShop(heist, i, actions.onLetter))),
    renderGetawayBar(heist, message, actions));
}

function renderLootBar(heist, nightNumber, nightCount, score) {
  const slots = fillLootSlots(heist);
  return el('header.loot-bar', {},
    el('div.night-name', {}, el('b', {}, 'The Letter Thief'), el('span', {}, `Night ${nightNumber} of ${nightCount}: ${heist.night.street}`)),
    el('div.loot', {},
      el('span.loot-label', {}, 'Steal a'),
      // A filled slot wears the neon of the sign its letter came from.
      [...heist.night.loot].map((char, i) => el(slots[i] ? `span.slot.filled.neon-${heist.night.signs[slots[i].sign].color}` : 'span.slot', {}, char))),
    el('div.take', {}, el('span', {}, 'Take'), el('b', {}, `$${score.take}`), el('small', {}, `best $${score.best}`)),
    el('div.alarms', { 'aria-label': `${heist.alarms} of ${MAX_ALARMS} alarms` },
      el('span', {}, 'Alarms'),
      el('div', {}, Array.from({ length: MAX_ALARMS }, (_, i) => el(i < heist.alarms ? 'i.siren.on' : 'i.siren')))));
}

function renderRuleStrip() {
  return el('p.rule-strip', {},
    el('b', {}, 'Click a letter'), ' to steal it.  ', el('b', {}, 'Stolen letters'), ' spell the loot.  ', el('b', {}, 'Letters left behind'), ' must still read as a real word.');
}

function renderShop(heist, sign, onLetter) {
  const { word, shop, color } = heist.night.signs[sign];
  const touched = signIsTouched(heist, sign);
  const verdict = touched ? knownVerdict(heist, sign) : undefined;
  const state = verdict === true ? 'good' : verdict === false ? 'bad' : touched ? 'untested' : 'untouched';
  return el(`article.shop.${state}`, {},
    el(`div.sign.neon-${color}`, {}, [...word].map((char, letter) => {
      const gone = isStolen(heist, sign, letter);
      return el(gone ? 'button.bulb.gone' : 'button.bulb', {
        'data-sign': sign, 'data-letter': letter, 'aria-pressed': String(gone),
        'aria-label': `${char} of ${word}${gone ? ', stolen' : ''}`,
        onclick: () => onLetter(sign, letter),
      }, char);
    })),
    el(`div.awning.neon-${color}`),
    el('div.shop-front', {}, el('span.shop-name', {}, shop), renderReading(state, signReads(heist, sign))));
}

function renderReading(state, reads) {
  const label = { good: 'real word', bad: 'not a word!', untested: 'now reads', untouched: 'untouched' }[state];
  const mark = { good: '✓ ', bad: '✗ ' }[state] ?? '';
  return el('span.reading', {}, el('small', {}, label), state === 'untouched' ? null : el('b', {}, mark + (reads || '…')));
}

function renderGetawayBar(heist, message, actions) {
  return el('footer.getaway-bar', {},
    drawThief(),
    el('p.message', {}, message),
    el('button.small-button', { onclick: actions.onHint }, 'Tip-off (H)'),
    el('button.small-button', { onclick: actions.onRules }, 'Rules (R)'),
    el(lootIsComplete(heist) ? 'button.big-button.ready' : 'button.big-button', { onclick: actions.onGetaway }, 'Getaway ⏎'));
}
