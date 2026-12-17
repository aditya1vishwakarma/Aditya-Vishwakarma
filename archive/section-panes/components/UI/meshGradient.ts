/**
 * A mesh gradient from a few colours, as Apple Music draws one behind what's playing: soft pools of each colour,
 * melting into one another with no line and no centre to any of them, their boundaries curving.
 *
 * Give it two to five colours (a work's `mesh` in constants.ts, in sRGB hex) and it lays them on a 3×3 grid of
 * points, as SwiftUI's `MeshGradient` takes them:
 * - the corners, going round from the top left: the first colour, the second, the third, the fourth (where there are
 *   fewer, they go round again, the first and second taking the far corners);
 * - the middle of each side, the two corners either side of it met;
 * - the centre, the fifth colour if there is one, otherwise all of them met, so the middle is where they meet.
 * Where colours meet at a point, they're as vivid as they are apart (`meet`).
 * Between the points every colour is blended in OKLab, which keeps a blend between two hues bright rather than going
 * grey through the middle, on a smootherstep, so each point is a soft pool rather than a peak. And the grid is bent
 * a little (two slow waves across it), so the pools have the curved edges of a mesh rather than a lattice's.
 *
 * Then it's softened (a blur of `SOFTEN` px, three passes, in OKLab), so the grid's cells leave no crease where they
 * meet. It's drawn small (`SIZE`) and laid over the card stretched, as the browser smooths it: a few KB, made once
 * per set of colours. A touch of noise on each pixel keeps the stretched gradient from banding.
 */

type Lab = [number, number, number];

const toLinear = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toByte = (v: number) => {
  v = Math.min(1, Math.max(0, v));
  return (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055) * 255;
};

const toLab = (hex: string): Lab => {
  const n = parseInt(hex.replace('#', '').slice(0, 6), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};

const toRgb = ([L, A, B]: Lab): [number, number, number] => {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [
    toByte(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    toByte(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    toByte(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
};

const mix = (a: Lab, b: Lab, t: number): Lab => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const chroma = (c: Lab) => Math.hypot(c[1], c[2]);
/**
 * Colours met at a point of the grid: their mean in OKLab, its chroma brought back up to theirs on average. A plain
 * mean of two far-apart hues goes grey; this keeps where they meet as vivid as they are.
 */
const meet = (cs: Lab[]): Lab => {
  const m = cs.reduce<Lab>((s, c) => [s[0] + c[0] / cs.length, s[1] + c[1] / cs.length, s[2] + c[2] / cs.length], [0, 0, 0]);
  const want = cs.reduce((s, c) => s + chroma(c) / cs.length, 0);
  const has = chroma(m);
  return has > 1e-4 ? [m[0], (m[1] * want) / has, (m[2] * want) / has] : m;
};
const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** How large it's drawn, wide and tall: small, as it's stretched and smoothed over the card. */
export const SIZE = { width: 96, height: 48 };
/** The bend in the grid: how far each of its two waves moves a point, as a share of the whole. */
const BEND = 0.07;
/** How far it's softened, in its own pixels, each pass. */
const SOFTEN = 4;

/** A box blur along rows (`step` 1) or columns (`step` width), its edges held, on three channels of floats. */
const boxPass = (src: Float32Array, width: number, height: number, along: 'x' | 'y', r: number) => {
  const out = new Float32Array(src.length);
  const len = along === 'x' ? width : height;
  const lines = along === 'x' ? height : width;
  for (let line = 0; line < lines; line++) {
    const at = (k: number) => {
      const q = Math.min(len - 1, Math.max(0, k));
      return (along === 'x' ? line * width + q : q * width + line) * 3;
    };
    for (let k = 0; k < len; k++) {
      let a = 0;
      let b = 0;
      let c = 0;
      for (let d = -r; d <= r; d++) {
        const i = at(k + d);
        a += src[i];
        b += src[i + 1];
        c += src[i + 2];
      }
      const o = at(k);
      const n = 2 * r + 1;
      out[o] = a / n;
      out[o + 1] = b / n;
      out[o + 2] = c / n;
    }
  }
  return out;
};

/** The 3×3 grid of points' colours, row by row from the top, for the colours given. */
const gridOf = (colours: string[]): Lab[][] => {
  const c = (colours.length ? colours : ['#E5E5E5']).map(toLab);
  const at = (i: number) => c[i % c.length];
  const tl = at(0);
  const tr = at(1);
  const br = c.length > 2 ? at(2) : at(0);
  const bl = c.length > 3 ? at(3) : at(1);
  const centre = c.length > 4 ? at(4) : meet(c.slice(0, 4));
  return [
    [tl, meet([tl, tr]), tr],
    [meet([tl, bl]), centre, meet([tr, br])],
    [bl, meet([bl, br]), br],
  ];
};

/** The mesh's pixels, RGBA, `width` by `height`. Pure, so it can be drawn anywhere (a canvas, or a script's image). */
export const meshPixels = (colours: string[], width = SIZE.width, height = SIZE.height) => {
  const grid = gridOf(colours);
  let lab = new Float32Array(width * height * 3);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const u0 = x / (width - 1);
      const v0 = y / (height - 1);
      // The grid bent: two slow waves, one along each way, so the pools' edges curve.
      const u = Math.min(1, Math.max(0, u0 + BEND * Math.sin(Math.PI * 2 * (v0 * 0.85 + 0.12))));
      const v = Math.min(1, Math.max(0, v0 + BEND * Math.sin(Math.PI * 2 * (u0 * 0.7 + 0.55))));
      const gu = u * 2;
      const gv = v * 2;
      const i = Math.min(1, Math.floor(gu));
      const j = Math.min(1, Math.floor(gv));
      const fu = smoother(gu - i);
      const fv = smoother(gv - j);
      const top = mix(grid[j][i], grid[j][i + 1], fu);
      const foot = mix(grid[j + 1][i], grid[j + 1][i + 1], fu);
      lab.set(mix(top, foot, fv), (y * width + x) * 3);
    }
  }
  for (let pass = 0; pass < 3; pass++) lab = boxPass(boxPass(lab, width, height, 'x', SOFTEN), width, height, 'y', SOFTEN);
  const out = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const rgb = toRgb([lab[i * 3], lab[i * 3 + 1], lab[i * 3 + 2]]);
    for (let ch = 0; ch < 3; ch++) out[i * 4 + ch] = rgb[ch] + (Math.random() - 0.5);
    out[i * 4 + 3] = 255;
  }
  return out;
};

const made = new Map<string, string>();

/** The mesh as an image to lay over the card (a PNG's data URL), made once for each set of colours. */
export const meshImage = (colours: string[]) => {
  const key = colours.join();
  const had = made.get(key);
  if (had) return had;
  const canvas = document.createElement('canvas');
  canvas.width = SIZE.width;
  canvas.height = SIZE.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.putImageData(new ImageData(meshPixels(colours), SIZE.width, SIZE.height), 0, 0);
  const url = canvas.toDataURL('image/png');
  made.set(key, url);
  return url;
};
