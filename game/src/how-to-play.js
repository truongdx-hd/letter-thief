import { el } from './dom.js';
import { PAY } from './heist-take.js';
import { drawThief } from './thief-portrait.js';

// The first screen: the whole game explained with one worked example.
function exampleSign(word, gone, verdict, text) {
  return el(`div.example.${verdict}`, {},
    el('div.example-sign.neon-pink', {}, [...word].map((c, i) => el(i === gone ? 'span.bulb.gone' : 'span.bulb', {}, c))),
    el('div.example-reads', {}, verdict === 'good' ? '✓ ' : '✗ ', [...word].filter((_, i) => i !== gone).join('')),
    el('p', {}, text));
}

export function renderHowToPlay(onStart, startLabel) {
  return el('section.how-to', {},
    drawThief(),
    el('h1.title', {}, 'The ', el('span.title-neon', {}, 'Le', el('span.title-dead', {}, 't'), 'ter'), ' Thief'),
    el('p.tagline', {}, 'Steal letters from shop signs. Leave real words behind.'),
    el('div.examples', {},
      exampleSign('BREAD', 0, 'good', 'Steal the B and the baker sells READ. Nobody notices.'),
      exampleSign('BREAD', 4, 'bad', 'Steal the D and BREA is not a word. The alarm rings!')),
    el('ol.rules', {},
      el('li', {}, el('b', {}, 'Spell the loot. '), 'The letters you steal must spell tonight’s prize, like P-I-E.'),
      el('li', {}, el('b', {}, 'Leave real words. '), 'Every sign you touch must still read as a word. Letters never move.'),
      el('li', {}, el('b', {}, 'Run for it. '), 'Getaway tests the street. Three alarms and you are caught.'),
      el('li', {}, el('b', {}, 'Fatten the take. '), `$${PAY.loot} a letter, +$${PAY.bigLift} per extra letter off one sign, +$${PAY.quiet} per sign left alone.`),
      el('li', {}, el('b', {}, 'Stay quiet. '), `An alarm costs $${PAY.alarm}, a tip-off $${PAY.tip}. Can you match each street’s best?`)),
    el('p.controls', {},
      el('kbd', {}, 'Click'), ' or ', el('kbd', {}, '← ↑ ↓ →'), ' + ', el('kbd', {}, 'Space'), ' steal / put back   ',
      el('kbd', {}, 'Enter'), ' getaway   ', el('kbd', {}, 'H'), ' tip-off   ', el('kbd', {}, 'R'), ' rules   ', el('kbd', {}, 'M'), ' mute'),
    el('button.big-button', { onclick: onStart, 'data-primary': true }, startLabel));
}
