import { el } from './dom.js';
import { isStolen } from './heist-rules.js';
import { drawThief } from './thief-portrait.js';

// The newspaper: a short edition after each night, the full front page at the end.
export function headlinesOf(heist, reads) {
  return heist.night.signs.map((sign, i) => ({
    was: sign.word, now: reads[i], text: sign.reads[reads[i]], color: sign.color,
    letters: [...sign.word].map((char, letter) => ({ char, gone: isStolen(heist, i, letter) })),
  }))
    .filter((h) => h.text);
}

// A press photo of the robbed sign, exactly as the player left it.
function signPhoto({ was, now, letters, color }) {
  return el(`div.sign-photo.neon-${color}`, { role: 'img', 'aria-label': `The ${was} sign now reads ${now}` },
    letters.map(({ char, gone }) => el(gone ? 'span.bulb.gone' : 'span.bulb', {}, char)));
}

function story(news) {
  return el('article.story', {}, signPhoto(news), el('h3', {}, news.text));
}

function wantedPoster(rank) {
  return el('aside.wanted', {}, el('b.wanted-title', {}, 'WANTED'), drawThief(), el('p', {}, 'for being'), el('b.wanted-rank', {}, rank));
}

function masthead(line) {
  return el('header.masthead', {}, el('h1', {}, 'The Daily Vowel'), el('p', {}, line));
}

export function renderMorningEdition(result, onNext, nextLabel) {
  return el('section.paper', {},
    masthead(`${result.street} edition · All the news that still has its letters`),
    el('h2.splash', {}, `${result.loot} stolen from ${result.street}`),
    el('p.byline', {}, `${alarmText(result.alarms)} ${hintText(result.hints)} `,
      el('b', {}, `Take: $${result.take} of a possible $${result.best}.`),
      result.take === result.best ? el('span.clean-job', {}, 'CLEAN JOB') : null),
    el('div.stories', {}, result.headlines.map(story)),
    el('button.big-button', { onclick: onNext, 'data-primary': true }, nextLabel));
}

export function renderFrontPage(results, onAgain) {
  const alarms = results.reduce((sum, r) => sum + r.alarms, 0);
  const hints = results.reduce((sum, r) => sum + r.hints, 0);
  const take = results.reduce((sum, r) => sum + r.take, 0);
  const best = results.reduce((sum, r) => sum + r.best, 0);
  return el('section.paper.front-page', {},
    masthead('Final edition · All the news that still has its letters'),
    el('h2.splash', {}, 'Letter Thief gets away with DIAMOND'),
    el('p.byline', {}, `${alarmText(alarms)} ${hintText(hints)} `, el('b', {}, `Total take: $${take} of $${best}.`)),
    el('div.front-columns', {},
      wantedPoster(thiefRank(alarms + hints)),
      el('div.robberies', {}, results.map((r) => el('article.robbery', {},
        el('span.haul', {}, r.loot, el('small', {}, `$${r.take} of $${r.best}`)),
        el('h3', {}, r.headlines[r.headlines.length - 1].text),
        signPhoto(r.headlines[r.headlines.length - 1]))))),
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
