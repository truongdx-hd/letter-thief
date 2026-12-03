import { el } from './dom.js';

// The newspaper: a short edition after each night, the full front page at the end.
export function headlinesOf(heist, reads) {
  return heist.night.signs.map((sign, i) => ({ was: sign.word, now: reads[i], text: sign.reads[reads[i]] }))
    .filter((h) => h.text);
}

function headline({ was, now, text }, tag = 'h3') {
  return el('article.story', {}, el(tag, {}, text), el('p.was-now', {}, el('s', {}, was), ' → ', el('b', {}, now)));
}

function masthead(line) {
  return el('header.masthead', {}, el('h1', {}, 'The Daily Vowel'), el('p', {}, line));
}

export function renderMorningEdition(result, onNext, nextLabel) {
  return el('section.paper', {},
    masthead(`${result.street} edition · All the news that still has its letters`),
    el('h2.splash', {}, `${result.loot} stolen from ${result.street}`),
    el('p.byline', {}, `The thief left only real words behind. ${alarmText(result.alarms)} ${hintText(result.hints)}`),
    el('div.stories', {}, result.headlines.map((h) => headline(h))),
    el('button.big-button', { onclick: onNext, 'data-primary': true }, nextLabel));
}

export function renderFrontPage(results, onAgain) {
  const alarms = results.reduce((sum, r) => sum + r.alarms, 0);
  const hints = results.reduce((sum, r) => sum + r.hints, 0);
  return el('section.paper.front-page', {},
    masthead('Final edition · All the news that still has its letters'),
    el('h2.splash', {}, 'Letter Thief gets away with DIAMOND'),
    el('p.byline', {}, `Five streets robbed. ${alarmText(alarms)} ${hintText(hints)} Police call the suspect `, el('b', {}, thiefRank(alarms + hints)), '.'),
    el('div.haul', {}, results.map((r) => el('span', {}, r.loot))),
    el('div.stories', {}, results.map((r) => headline(r.headlines[r.headlines.length - 1]))),
    el('button.big-button', { onclick: onAgain, 'data-primary': true }, 'Rob the town again'));
}

export function renderCaught(heist, onRetry) {
  return el('section.paper', {},
    masthead('Late edition · Thief in custody'),
    el('h2.splash', {}, `Caught on ${heist.night.street}!`),
    el('p.byline', {}, `Three alarms were too many. The ${heist.night.loot} is safe, for now.`),
    el('button.big-button', { onclick: onRetry, 'data-primary': true }, 'Escape and try this street again'));
}

const alarmText = (n) => (n === 0 ? 'No alarm rang.' : n === 1 ? 'One alarm rang.' : `${n} alarms rang.`);
const hintText = (n) => (n === 0 ? 'No one tipped them off.' : n === 1 ? 'One tip-off was used.' : `${n} tip-offs were used.`);

export function thiefRank(slips) {
  if (slips === 0) return 'a Phantom of the Alphabet';
  if (slips <= 3) return 'a Master of Letters';
  if (slips <= 7) return 'a Consonant Professional';
  return 'a Vowel Offender';
}
