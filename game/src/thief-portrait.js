// The thief: a small masked figure with a sack of letters, drawn as SVG.
const DRAWING = `
<svg viewBox="0 0 120 110" aria-hidden="true">
  <path d="M70 60q36-18 44 16t-26 32q-30 2-28-22z" fill="#b98a4e" stroke="#2a1b00" stroke-width="3"/>
  <text x="90" y="94" font-family="Arial Black,sans-serif" font-size="24" font-weight="900" text-anchor="middle" fill="#2a1b00">A</text>
  <path d="M14 108q0-44 32-44t32 44z" fill="#f4efe2"/>
  <path d="M19 84h54M15 98h61" stroke="#221b45" stroke-width="7"/>
  <circle cx="46" cy="42" r="26" fill="#ffd9b0"/>
  <path d="M19 36q4-30 27-30t27 30z" fill="#221b45" stroke="#6a6390" stroke-width="2"/>
  <path d="M20 38h52v13q-13 6-26-2-13 8-26 2z" fill="#120e29"/>
  <circle cx="36" cy="45" r="4.5" fill="#fff"/><circle cx="57" cy="45" r="4.5" fill="#fff"/>
  <circle cx="38" cy="45" r="2"/><circle cx="59" cy="45" r="2"/>
  <path d="M38 58q9 7 17-1" fill="none" stroke="#2a1b00" stroke-width="3" stroke-linecap="round"/>
</svg>`;

export function drawThief() {
  const frame = document.createElement('div');
  frame.className = 'thief';
  frame.innerHTML = DRAWING;
  return frame;
}
