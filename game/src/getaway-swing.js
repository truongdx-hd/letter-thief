import { el } from './dom.js';
import { drawThief } from './thief-portrait.js';

// The theft you can see: the thief swings the stolen letter from its gap up to the loot bar.
export function swingToLoot(stage, sign, letter, char) {
  const gap = stage.querySelector(`[data-sign="${sign}"][data-letter="${letter}"]`);
  const slot = [...stage.querySelectorAll('.slot.filled')].find((s) => s.textContent === char);
  if (!gap || !slot || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const centre = (node) => { const b = node.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; };
  const from = centre(gap);
  const to = centre(slot);
  const bend = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + 210];
  const along = (t) => from.map((v, i) => (1 - t) ** 2 * v + 2 * t * (1 - t) * bend[i] + t ** 2 * to[i]);
  const place = ([x, y]) => `translate(${x}px, ${y}px)`;
  const fly = (node, delay) => {
    document.body.append(node);
    const frames = Array.from({ length: 11 }, (_, i) => ({ transform: place(along(i / 10)) }));
    node.animate(frames, { duration: 900, delay, fill: 'both' }).finished.then(() => node.remove(), () => node.remove());
  };
  [1, 2, 3, 4].forEach((n) => fly(el(`div.swing.ghost.ghost-${n}`, { 'aria-hidden': 'true' }, el('b', {}, char)), n * 95));
  fly(el('div.swing.leader', { 'aria-hidden': 'true' }, drawThief(), el('b', {}, char)), 0);
}
