// Small synthesised sounds: a bulb squeak, a buzz, an alarm, an escape.
let audio = null;
let muted = false;

export function toggleMute() {
  muted = !muted;
  return muted;
}

function note(freq, at, length, type = 'sine', volume = 0.08) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const start = audio.currentTime + at;
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(start);
  osc.stop(start + length);
}

const TUNES = {
  stolen: () => { note(880, 0, 0.08, 'triangle'); note(1320, 0.06, 0.12, 'triangle'); },
  returned: () => { note(660, 0, 0.08, 'triangle'); note(440, 0.06, 0.12, 'triangle'); },
  refused: () => note(120, 0, 0.15, 'square', 0.03),
  alarm: () => [0, 0.2, 0.4].forEach((t) => { note(740, t, 0.1, 'sawtooth', 0.05); note(520, t + 0.1, 0.1, 'sawtooth', 0.05); }),
  escaped: () => [392, 494, 587, 784].forEach((f, i) => note(f, i * 0.1, 0.3, 'triangle')),
};

export function play(name) {
  if (muted) return;
  audio ??= new AudioContext();
  audio.resume();
  TUNES[name]();
}
