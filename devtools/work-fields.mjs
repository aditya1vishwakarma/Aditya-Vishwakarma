/**
 * What a selected work's card in a room needs from its picture (`SelectedCard` in components/Home/sections.tsx), for
 * its entry in PROJECTS (constants.ts).
 *
 *   node devtools/work-fields.mjs <picture> [--screen <x>,<y>]
 *
 * The picture is a file, or its address (images.adityavishwakarma.com/projecthumbnails/…). It gives:
 * - `field`: the colour of the picture's edges, in sRGB, as a browser shows it: the background the work's picture was
 *   made on, which the card shows while the picture loads. It says if the edges aren't one flat colour.
 * - `art`: where what's pictured is, left, top, right and foot, each a share of the picture's width or height. The card
 *   draws the picture larger than its frame, so what's pictured fills it but for a margin.
 * - With `--screen` and a point inside one of the picture's phones (shares of its width and height, as `0.5,0.4`), that
 *   phone's screen: left, top, width and height, as shares. Its `live` recording plays there. Found from outside the
 *   phone in, each way: out from the point to the field, then back in across the frame's rim and its near-black bezel
 *   to the first pixel that isn't (up and down a little in from the screen's left, clear of the island). From outside,
 *   so a screen that's dark itself, or has dark things on it, isn't taken for the bezel. A bezel drawn soft and grey
 *   can read a few pixels large: its shape beside an iPhone's says so, and a few pixels in a 1600-wide picture is
 *   under one on the card.
 *
 * Nothing is written: copy the values into the work's entry.
 */
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const args = process.argv.slice(2);
const at = args.indexOf('--screen');
const point = at >= 0 ? args.splice(at, 2)[1]?.split(',').map(Number) : null;
if (args.length !== 1 || (at >= 0 && !(point?.length === 2 && point.every((v) => v > 0 && v < 1)))) {
  console.error('usage: node devtools/work-fields.mjs <picture> [--screen <x>,<y>]');
  process.exit(1);
}
const picture = args[0];

/** How wide a strip of each edge is read, and how near the field its pixels must be to count as it. */
const EDGE = 8;
const NEAR = 3;
/** How far from the field a pixel must be (its three channels' differences, added) to count as pictured. */
const PICTURED = 36;
/** Darker than this is a phone's bezel; a few pixels of the field in a row is outside the phone. */
const BEZEL = 22;
const RUN = 3;
/** Brighter than the last by more than this, a step in, and it's still the bezel's soft inner edge. */
const RAMP = 6;

const hex = (c) => `#${c.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
const share = (v) => Number(v.toFixed(4));

const bytes = /^https?:\/\//.test(picture) ? Buffer.from(await (await fetch(picture)).arrayBuffer()) : await readFile(picture);
const { data, info } = await sharp(bytes).toColourspace('srgb').removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height } = info;
const px = (x, y) => [...data.subarray((y * width + x) * 3, (y * width + x) * 3 + 3)];
const light = (x, y) => {
  const [r, g, b] = px(x, y);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

// Every pixel in a strip along each edge, and the colour most of them are.
const edge = [];
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    if (x < EDGE || y < EDGE || x >= width - EDGE || y >= height - EDGE) edge.push(px(x, y));
  }
}
const counts = new Map();
for (const c of edge) counts.set(c.join(), (counts.get(c.join()) ?? 0) + 1);
const field = [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0].split(',').map(Number);
const flat = edge.filter((c) => c.every((v, i) => Math.abs(v - field[i]) <= NEAR)).length / edge.length;

// The box round everything that isn't the field.
let [left, top, right, foot] = [width, height, -1, -1];
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const c = px(x, y);
    if (Math.abs(c[0] - field[0]) + Math.abs(c[1] - field[1]) + Math.abs(c[2] - field[2]) > PICTURED) {
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      foot = Math.max(foot, y);
    }
  }
}

console.log(`${picture}  (${width}×${height})`);
console.log(`  field: '${hex(field)}',${flat < 0.98 ? `  ← edges only ${(flat * 100).toFixed(1)}% the field: not one flat colour` : ''}`);
console.log(`  art: [${[left / width, top / height, (right + 1) / width, (foot + 1) / height].map(share).join(', ')}],`);

if (point) {
  const isField = (x, y) => {
    const c = px(x, y);
    return Math.abs(c[0] - field[0]) + Math.abs(c[1] - field[1]) + Math.abs(c[2] - field[2]) <= PICTURED;
  };
  // Out from the point to the field; then back in, across the rim and the bezel, to the screen's first pixel.
  const edgeFrom = (x, y, dx, dy) => {
    let run = 0;
    for (; ; x += dx, y += dy) {
      if (x < 0 || y < 0 || x >= width || y >= height) return null;
      run = isField(x, y) ? run + 1 : 0;
      if (run === RUN) break;
    }
    const dark = (x, y) => light(x, y) < BEZEL;
    while (!dark(x, y)) {
      x -= dx;
      y -= dy;
      if (x < 0 || y < 0 || x >= width || y >= height) return null;
    }
    while (dark(x, y)) {
      x -= dx;
      y -= dy;
    }
    // A bezel drawn soft fades into the screen over a pixel or two: past that, to where the light levels off.
    while (light(x - dx, y - dy) - light(x, y) > RAMP) {
      x -= dx;
      y -= dy;
    }
    return dx ? x : y;
  };
  const sx = Math.round(point[0] * width);
  const sy = Math.round(point[1] * height);
  const l = edgeFrom(sx, sy, -1, 0);
  const r = edgeFrom(sx, sy, 1, 0);
  if (l === null || r === null) {
    console.error('  no field either side of that point: is it inside a phone?');
    process.exit(1);
  }
  const x = Math.round(l + (r - l) * 0.18);
  const t = edgeFrom(x, sy, 0, -1);
  const b = edgeFrom(x, sy, 0, 1);
  if (t === null || b === null) {
    console.error('  no field above or below that point: is it inside a phone?');
    process.exit(1);
  }
  const box = [l, t, r - l + 1, b - t + 1];
  console.log(`  screen: [${[box[0] / width, box[1] / height, box[2] / width, box[3] / height].map(share).join(', ')}],  (${box.join(', ')} px; ${(box[2] / box[3]).toFixed(3)} wide to tall, an iPhone's is ${(393 / 852).toFixed(3)})`);
}
