/**
 * Records a stretch of a prototype's self-running demo, the phone's screen alone, as frames for a selected work's loop
 * (`live` on its entry in constants.ts; `SelectedCard` in components/Home/sections.tsx).
 *
 *   node devtools/card-loop.mjs <prototype> <from-seconds> <to-seconds> <out-folder> [fps=30]
 *   swift devtools/frames-to-video.swift <out-folder> <loop.mp4>
 *
 * `<prototype>` is its folder in public/prototypes (keep-this-vibe, photo-captions). It's served from public/ on a
 * port of its own and opened in its self-running version (`?watch=1`) in headless Chromium; the screen
 * (`.screen`, 393 by 852) is recorded from the DevTools screencast and cut to the stretch asked for, counted from
 * when the demo starts, one frame each 1/fps. Choose the stretch so it starts on the screen the work's picture shows
 * on that phone: the loop takes the still's place as it starts.
 *
 * Needs Playwright and its headless Chromium, which the site doesn't depend on:
 *   npm i --no-save playwright && npx playwright install chromium-headless-shell
 */
import { createServer } from 'node:http';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const [name, fromArg, toArg, out, fpsArg] = process.argv.slice(2);
const from = Number(fromArg);
const to = Number(toArg);
const fps = Number(fpsArg ?? 30);
if (!name || !out || !(to > from) || !(fps > 0)) {
  console.error('usage: node devtools/card-loop.mjs <prototype> <from-seconds> <to-seconds> <out-folder> [fps]');
  process.exit(1);
}
let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.error('Needs Playwright: npm i --no-save playwright && npx playwright install chromium-headless-shell');
  process.exit(1);
}

// public/, served as the site serves it.
const root = fileURLToPath(new URL('../public/', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const port = server.address().port;

// CHROMIUM: a Chromium to use in place of Playwright's own, where its version isn't the one installed.
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const page = await browser.newPage({ viewport: { width: 1280, height: 960 }, deviceScaleFactor: 1 });
await page.goto(`http://127.0.0.1:${port}/prototypes/${name}/index.html?watch=1`, { waitUntil: 'networkidle' });
await page.waitForTimeout(800);
const box = await page.locator('.screen').first().boundingBox();
const cdp = await page.context().newCDPSession(page);
const frames = [];
cdp.on('Page.screencastFrame', async (f) => {
  frames.push({ t: f.metadata.timestamp, data: Buffer.from(f.data, 'base64') });
  await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
});
await cdp.send('Page.startScreencast', { format: 'png', everyNthFrame: 1 });
await page.waitForTimeout((to + 0.5) * 1000);
await cdp.send('Page.stopScreencast');
await browser.close();
server.close();

// One frame each 1/fps over the stretch: the last the screencast drew at or before that moment.
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
const start = frames[0].t;
const crop = { left: Math.round(box.x), top: Math.round(box.y), width: Math.round(box.width), height: Math.round(box.height) };
let at = 0;
let n = 0;
for (let t = from; t < to - 1e-6; t += 1 / fps) {
  while (at + 1 < frames.length && frames[at + 1].t - start <= t) at++;
  await writeFile(join(out, `f${String(n++).padStart(5, '0')}.png`), await sharp(frames[at].data).extract(crop).png().toBuffer());
}
console.log(`${name}: ${n} frames, ${from}s to ${to}s at ${fps}fps, ${crop.width}×${crop.height}, in ${out}`);
