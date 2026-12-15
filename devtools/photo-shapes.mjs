/**
 * Writes each photo's shape and colour into PHOTOS (constants.ts), read from the previews
 * make-previews.mjs left in devtools/previews-out/:
 *
 *   node devtools/photo-shapes.mjs
 *
 * - `ratio`: width over height, as the preview stands (it's auto-oriented when it's made),
 *   so About's mosaic can lay each photo out at its own shape before it's loaded.
 * - `tone`: its average colour, in sRGB, so its cell is that colour until the picture lands,
 *   and the mosaic reads as a mosaic from the first frame.
 *
 * Run it again after adding a photo (and its preview). Entries are matched by the preview's
 * name and rewritten in place; nothing else in constants.ts is touched.
 */
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PREVIEWS = join(ROOT, 'devtools', 'previews-out');
const CONSTANTS = join(ROOT, 'constants.ts');

const hex = (n) => Math.round(n).toString(16).padStart(2, '0');

let source = await readFile(CONSTANTS, 'utf8');
// One PHOTOS entry: its preview's name, and whatever ratio and tone it already has.
const ENTRY = /\{ preview: "([^"]*\/previewimges\/([\w-]+)\.avif)", full: "([^"]*)"(?:, ratio: [\d.]+)?(?:, tone: "#[0-9a-f]{6}")? \}/g;
const entries = [...source.matchAll(ENTRY)];
if (!entries.length) throw new Error('no PHOTOS entries found in constants.ts');

for (const [whole, preview, name, full] of entries) {
  const image = sharp(join(PREVIEWS, `${name}.avif`));
  const { width, height } = await image.metadata();
  // Averaged down to a single pixel, in sRGB, as a browser would show it.
  const { data } = await image.clone().toColourspace('srgb').resize(1, 1, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
  const ratio = +(width / height).toFixed(3);
  const tone = `#${hex(data[0])}${hex(data[1])}${hex(data[2])}`;
  source = source.replace(whole, `{ preview: "${preview}", full: "${full}", ratio: ${ratio}, tone: "${tone}" }`);
  console.log(`${name.padEnd(22)} ${String(width).padStart(4)}x${String(height).padEnd(4)}  ${String(ratio).padEnd(6)} ${tone}`);
}

await writeFile(CONSTANTS, source);
console.log(`\n${entries.length} photos -> constants.ts`);
