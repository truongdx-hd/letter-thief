// Plays the whole game in a real browser with real clicks and keys, and takes the screenshots.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';

const root = path.resolve(import.meta.dirname, '..');
const BROWSER = process.env.BROWSER_PATH ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const file = path.join(root, 'game', req.url === '/' ? 'index.html' : req.url);
  if (!fs.existsSync(file)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] }).end(fs.readFileSync(file));
}).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'letter-thief-'));
const browser = spawn(BROWSER, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', 'about:blank']);
const wsUrl = await new Promise((resolve, reject) => {
  let log = '';
  browser.stderr.on('data', (d) => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) resolve(m[0]); });
  setTimeout(() => reject(new Error(`browser did not start: ${log}`)), 20000).unref();
});
const port = new URL(wsUrl).port;
const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0;
const waiting = new Map();
const problems = [];
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  if (m.id) waiting.get(m.id)(m);
  if (m.method === 'Runtime.exceptionThrown') problems.push(m.params.exceptionDetails.exception?.description);
  if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) problems.push(m.params.response.url);
};
const cdp = (method, params = {}) => new Promise((r) => { waiting.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const js = async (expression) => {
  const { result } = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception.description);
  return result.result.value;
};
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const click = async (selector) => {
  const at = await js(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); e.scrollIntoView({ block: 'nearest' }); const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; })()`);
  for (const type of ['mousePressed', 'mouseReleased']) await cdp('Input.dispatchMouseEvent', { type, ...at, button: 'left', clickCount: 1 });
};
const press = async (key, code = key, vk = 0, text) => {
  await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: vk, text });
  await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: vk });
};
const enter = () => press('Enter', 'Enter', 13, '\r');
const text = () => js('document.body.innerText');
const steal = async (...pairs) => { for (const [s, l] of pairs) await click(`[data-sign="${s}"][data-letter="${l}"]`); };
const shoot = async (name) => {
  await pause(500);
  const size = await js('[document.documentElement.scrollWidth, document.documentElement.scrollHeight]');
  const { result } = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 88 });
  fs.writeFileSync(path.join(root, 'screenshots', name), Buffer.from(result.data, 'base64'));
  console.log(name, fs.statSync(path.join(root, 'screenshots', name)).size, 'bytes, page', size.join('x'));
};

try {
  await cdp('Runtime.enable');
  await cdp('Network.enable');
  await cdp('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await cdp('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/` });
  await pause(800);
  await shoot('2-how-to-play.jpg');

  // Night 1, keyboard only: COINS -I, BEARDS -E, SPORTS -P
  await enter();
  const right = (n) => Array.from({ length: n });
  for (const _ of right(2)) await press('ArrowRight', 'ArrowRight', 39);
  await press(' ', 'Space', 32, ' ');
  assert.match(await text(), /CONS/);
  await press('ArrowDown', 'ArrowDown', 40); // BEARDS, third letter
  await press('ArrowLeft', 'ArrowLeft', 37);
  await press(' ', 'Space', 32, ' ');
  for (const _ of right(6)) await press('ArrowRight', 'ArrowRight', 39);
  await press(' ', 'Space', 32, ' ');
  await enter();
  assert.match(await text(), /PIE stolen from Crumb Alley/);
  await enter();

  // Night 2, mouse: a refused letter, then a clean getaway
  await steal([0, 0]);
  assert.match(await text(), /There is no C in LAMP/);
  await steal([0, 3], [1, 1], [2, 2], [3, 1]);
  await click('.big-button');
  assert.match(await text(), /LAMP stolen/);
  await click('.big-button');

  // Night 3: get caught, try again, use a tip-off
  await steal([0, 0], [1, 2], [2, 1], [3, 1], [3, 3]);
  for (const _ of right(3)) await click('.big-button');
  assert.match(await text(), /Caught on Regent Row/);
  await click('.big-button');
  await press('h', 'KeyH', 72, 'h');
  assert.match(await text(), /A whisper/);
  await steal([0, 0], [1, 2], [2, 1], [3, 1], [4, 2]);
  await click('.big-button');
  await click('.big-button');

  // Night 4
  await steal([0, 3], [0, 4], [1, 3], [2, 1], [3, 0]);
  await click('.big-button');
  assert.match(await text(), /PIANO stolen/);
  await click('.big-button');

  // Night 5: the tempting wrong plan, its alarm, then the fix
  await steal([0, 0], [1, 1], [1, 4], [2, 3], [3, 4], [4, 3], [5, 2]);
  await click('.big-button');
  assert.match(await text(), /ALARM! Nobody sells WAGOS/);
  // Take the A again and photograph it mid-flight, frozen so every run gets the same frame.
  await steal([5, 2], [5, 2]);
  await js('document.getAnimations().forEach((a) => { a.pause(); a.currentTime = 500; })');
  await shoot('1-heist.jpg');
  await js('document.getAnimations().forEach((a) => a.finish())');
  await steal([1, 1], [3, 3]);
  await click('.big-button');
  assert.match(await text(), /DIAMOND stolen/);
  await shoot('3-morning-after.jpg');
  await click('.big-button');
  assert.match(await text(), /Letter Thief gets away/);
  assert.match(await text(), /4 alarms rang\. One tip-off/);
  await shoot('4-front-page.jpg');
  await click('.big-button');
  assert.match(await text(), /Steal letters from shop signs/);
  assert.deepEqual(problems, []);
  console.log('PLAYTHROUGH OK');
} finally {
  await cdp('Browser.close');
  server.close();
  await pause(800);
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
