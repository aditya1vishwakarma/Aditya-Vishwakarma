import * as THREE from 'three';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';
import { TUFT_ATLAS } from './grass';
import { LEAF_ATLAS_SIZE } from './leafAtlas';
import { DRIFT } from './clouds';
import { DAISY_ATLAS, GROVE_ATLAS, SHORE, WOODS_LINE } from './scenery';
import { CAST_SUN_DIR, DIGITAL, EVENING, LAKE, MAX_LOBES, PALETTES, SCENE_COLOURS, SUN_DIR, TREE, type Ramp, type Season } from './mapleConfig';
import { BEARING, EYE, LOOK } from './shot';
import { SWAY_GLSL } from './wind';

/**
 * How everything is painted.
 *
 * Nothing here is lit the physical way. Each surface works out one number —
 * how much light reaches it, from 0 in deep shade to 1 in full sun — and
 * looks that up in a ramp of four painted colours. So shadow is never just
 * darker: grass shades toward blue-green, maple leaves toward crimson, bark
 * toward violet, as a painter would mix them. The bands between the four are
 * soft but distinct, which is most of what makes it read as drawn.
 *
 * Shadow comes from the leaf masses themselves. Each is a sphere to the
 * shaders, and a point is in shade when any of them stands between it and
 * the sun — one shape, one flat tone, however many overlap, with a defined
 * edge, the way a shadow is painted. No shadow maps.
 *
 * All colour is worked in display space, straight from the hex values, and
 * written out untouched — what's in the palette is what's on screen.
 */

/** A hex colour as the shaders take it: display-space RGB, 0–1. */
export const rgb = (hex: string, out = new THREE.Vector3()) => {
  const c = new THREE.Color();
  c.setStyle(hex, THREE.LinearSRGBColorSpace);
  return out.set(c.r, c.g, c.b);
};
const ramp = (r: Ramp) => r.map((hex) => rgb(hex));

/* ─── Shared uniforms ──────────────────────────────────────────── */

export interface SceneUniforms {
  uTime: { value: number };
  uGust: { value: number };
  /** The air stilled, 0 to 1: the tree at rest in a section's room, its trunk widened by `TREE.roomGirth`. */
  uCalm: { value: number };
  uSun: { value: THREE.Vector3 };
  /** The sun the tree's shadow on the grass is cast from. */
  uCastSun: { value: THREE.Vector3 };
  /** Leaf masses where they are this frame: centre, and radius in w. */
  uLobes: { value: THREE.Vector4[] };
  uLeaf: { value: THREE.Vector3[] };
  uLeafAlt: { value: THREE.Vector3[] };
  uGrass: { value: THREE.Vector3[] };
  uGrassPatch: { value: THREE.Vector3 };
  uGrove: { value: THREE.Vector3[] };
  /** The light: 0 the afternoon sun, 1 evening and the moon (dark mode). Every shader mixes by it. */
  uDusk: { value: number };
  uMoonlight: { value: THREE.Vector3 };
  /** Toward the moon, and the sheen it puts on what faces it. */
  uMoonDir: { value: THREE.Vector3 };
  uSheen: { value: THREE.Vector3 };
  /** The air the distance fades into, by day and in the evening. */
  uHaze: { value: THREE.Vector3 };
  uDuskHaze: { value: THREE.Vector3 };
  /** When leaves have just come down (on uTime's clock), and a seed for each, in x and y: the grass glitches then. */
  uLandings: { value: THREE.Vector4[] };
  /** 1 while things may glitch and flicker; 0 with a pane open, or with reduced motion. */
  uGlitchOn: { value: number };
}

/** A leaf has come down, `at` seconds on uTime's clock: the grass and the flowers glitch (DIGITAL.glitch). */
export const landing = (u: SceneUniforms, at: number) => {
  const slots = u.uLandings.value;
  const oldest = slots.reduce((o, q, i) => (q.x < slots[o].x ? i : o), 0);
  slots[oldest].set(at, Math.random() * 97, 0, 0);
};

/** Which way a point in the sky lies, from where the sky measures it: degrees from the shot's own line, and up from the horizon. */
const skyward = (az: number, el: number) => {
  const b = THREE.MathUtils.degToRad(az + BEARING);
  const e = THREE.MathUtils.degToRad(el);
  return new THREE.Vector3(Math.sin(b) * Math.cos(e), Math.sin(e), -Math.cos(b) * Math.cos(e));
};

export const createUniforms = (season: Season, dusk: boolean): SceneUniforms => {
  const p = PALETTES[season];
  return {
    uTime: { value: 0 },
    uGust: { value: 0 },
    uCalm: { value: 0 },
    uSun: { value: new THREE.Vector3(...SUN_DIR).normalize() },
    uCastSun: { value: new THREE.Vector3(...CAST_SUN_DIR).normalize() },
    // Unused masses sit far below the ground, where they shade nothing.
    uLobes: { value: Array.from({ length: MAX_LOBES }, () => new THREE.Vector4(0, -1e4, 0, 0.001)) },
    uLeaf: { value: ramp(p.leaf) },
    uLeafAlt: { value: ramp(p.leafAlt) },
    uGrass: { value: ramp(p.grass) },
    uGrassPatch: { value: rgb(p.grassPatch) },
    uGrove: { value: ramp(p.grove) },
    uDusk: { value: dusk ? 1 : 0 },
    uMoonlight: { value: rgb(EVENING.moonlight) },
    uMoonDir: { value: skyward(EVENING.moon.az, EVENING.moon.el) },
    uSheen: { value: rgb(EVENING.moon.sheen) },
    uHaze: { value: rgb(SCENE_COLOURS.haze) },
    uDuskHaze: { value: rgb(EVENING.haze) },
    uLandings: { value: Array.from({ length: DIGITAL.landings }, () => new THREE.Vector4(-1e4, 0, 0, 0)) },
    uGlitchOn: { value: 1 },
  };
};

/* ─── GLSL ─────────────────────────────────────────────────────── */

const NOISE_GLSL = /* glsl */ `
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
               mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm2(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      s += a * noise2(p);
      p = p * 2.03 + 17.1;
      a *= 0.5;
    }
    return s / 0.9375;
  }
  float hash13(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }
  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    vec3 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), u.x), mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), u.x), u.y),
      mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), u.x), mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), u.x), u.y),
      u.z);
  }
`;

/**
 * Where a gust is passing through the grass: bands that lie across the wind
 * and roll downwind over the hills, where the blades bend over and catch the
 * light. Needs uTime, uGust and the noise above.
 */
const GUST_GLSL = /* glsl */ `
  float gustWave(vec2 p) {
    return smoothstep(0.55, 0.92, noise2(vec2((p.x - uTime * 3.4) * 0.16, p.y * 0.05 + 3.0))) * uGust;
  }
`;

/**
 * Whether a tuft or a flower, by its own random number `id`, is glitched just now, as the grass and the flowers glitch
 * when a leaf comes down (DIGITAL.glitch): a share of them, each at its own moment, flickering for a beat or so; 1 or
 * 0, and a random number for this beat of it. Needs uTime and the noise.
 */
const GLITCH_GLSL = /* glsl */ `
  #define LANDINGS ${DIGITAL.landings}
  uniform vec4 uLandings[LANDINGS];
  uniform float uGlitchOn;

  vec2 glitched(float id) {
    vec2 g = vec2(0.0);
    for (int i = 0; i < LANDINGS; i++) {
      vec2 at = uLandings[i].xy;
      float age = uTime - at.x;
      if (age < 0.0 || age > ${DIGITAL.glitch.length.toFixed(2)}) continue;
      if (hash12(vec2(id * 57.3, at.y)) > ${DIGITAL.glitch.share.toFixed(2)}) continue;
      float from = hash12(vec2(id * 13.1, at.y + 3.0)) * ${(DIGITAL.glitch.length - DIGITAL.glitch.each).toFixed(2)};
      if (age < from || age > from + ${DIGITAL.glitch.each.toFixed(2)}) continue;
      float beat = floor(age * ${DIGITAL.glitch.beats.toFixed(1)});
      if (hash12(vec2(id * 7.7 + beat, at.y)) < 0.25) continue;
      g = vec2(1.0, hash12(vec2(id * 91.1, beat + at.y)));
    }
    return vec2(g.x * uGlitchOn, g.y);
  }
`;

/**
 * How a glitched tuft or flower is drawn (its fragment shader's side of GLITCH_GLSL), on a card widened to hold it.
 * Needs vGlitch, the glitch and a random number for this beat of it.
 *
 * - `tear`: its picture cut into slices up it that slip sideways, a slice now and then smeared out into streaks from
 *   one column of it, or gone for the beat; and in blocks.
 * - `corrupt`: its colours, slice by slice, channels swapped, or now and then turned inside out, all crushed to a few
 *   levels, and every other line of pixels dimmed.
 */
const TEAR_GLSL = /* glsl */ `
  float gh(float n) {
    return fract(sin(n * 12.9898 + vGlitch.y * 78.233) * 43758.5453);
  }

  // l is across the card (-0.5 to 0.5 holds the picture) and up it; blocks, how many across and up; slice, which
  // slice it fell in.
  vec2 tear(vec2 l, vec2 blocks, out float slice) {
    float rows = 3.0 + floor(gh(1.0) * 4.0);
    slice = floor(l.y * rows);
    if (gh(slice + 31.0) > 0.86) discard;
    vec2 q = l;
    if (gh(slice + 9.0) > 0.3) q.x += (gh(slice + 2.0) - 0.5) * 0.9;
    if (gh(slice + 17.0) > 0.75) q.x = (gh(slice + 23.0) - 0.5) * 0.5;
    return (floor(q * blocks) + 0.5) / blocks;
  }

  vec3 corrupt(vec3 col, float slice) {
    float k = gh(slice + 41.0);
    col = k < 0.2 ? col.brg : k < 0.36 ? col.gbr : k < 0.44 ? 1.0 - col : col;
    col = floor(col * 5.0 + 0.5) / 5.0;
    return col * (mod(floor(gl_FragCoord.y * 0.5), 2.0) < 1.0 ? 0.8 : 1.0);
  }
`;

/**
 * The lake, as the ground paints it: how far a point lies in from the shore, in metres, more than 0 in the water and
 * less on land; and in n, the way that grows fastest, out across the water. The shore is a closed loop of points, its
 * first again at its end.
 */
const LAKE_GLSL = /* glsl */ `
  #define SHORE_POINTS ${SHORE.points.length}
  uniform vec2 uShore[SHORE_POINTS];
  uniform vec4 uShoreBox;
  uniform float uLakeLevel;

  float lakeAt(vec2 p, out vec2 n) {
    float best = 1e9;
    vec2 off = vec2(1.0, 0.0);
    bool inside = false;
    for (int i = 0; i < SHORE_POINTS - 1; i++) {
      vec2 a = uShore[i];
      vec2 b = uShore[i + 1];
      vec2 ab = b - a;
      float t = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
      vec2 o = p - a - ab * t;
      float d = dot(o, o);
      if (d < best) {
        best = d;
        off = o;
      }
      if ((a.y > p.y) != (b.y > p.y) && p.x < a.x + (p.y - a.y) * ab.x / ab.y) inside = !inside;
    }
    n = normalize(off + vec2(1e-6, 0.0)) * (inside ? 1.0 : -1.0);
    return (inside ? 1.0 : -1.0) * sqrt(best);
  }
`;

/**
 * The sky's colour `el` degrees up from the horizon. By day, a wash from the soft blue along the hills to deep
 * blue overhead, blue soon after the horizon so the middle of the frame isn't a white haze; by night, the night's
 * colours, each easing into the next as the sky rises.
 * Needs uDusk.
 */
const SKY_GLSL = /* glsl */ `
  #define DUSK_STOPS ${EVENING.sky.length}
  uniform vec3 uZenith;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uDuskSky[DUSK_STOPS];
  uniform float uDuskAt[DUSK_STOPS];

  vec3 skyAt(float el) {
    vec3 day = mix(uHorizon, uMid, smoothstep(0.0, 9.0, el));
    day = mix(day, uZenith, smoothstep(5.0, 38.0, el));
    vec3 night = uDuskSky[0];
    for (int i = 1; i < DUSK_STOPS; i++) night = mix(night, uDuskSky[i], smoothstep(uDuskAt[i - 1], uDuskAt[i], el));
    return mix(day, night, uDusk);
  }
`;
const skyUniforms = () => ({
  uZenith: { value: rgb(SCENE_COLOURS.skyZenith) },
  uMid: { value: rgb(SCENE_COLOURS.skyMid) },
  uHorizon: { value: rgb(SCENE_COLOURS.skyHorizon) },
  uDuskSky: { value: EVENING.sky.map(([, c]) => rgb(c)) },
  uDuskAt: { value: EVENING.sky.map(([el]) => el) },
});

/** Four painted colours, darkest first, and soft steps between them. */
const RAMP_GLSL = /* glsl */ `
  vec3 ramp(float x, vec3 c0, vec3 c1, vec3 c2, vec3 c3) {
    vec3 c = mix(c0, c1, smoothstep(0.2, 0.3, x));
    c = mix(c, c2, smoothstep(0.46, 0.56, x));
    return mix(c, c3, smoothstep(0.78, 0.88, x));
  }
`;

/**
 * Evening (dark mode): the sun gone down, and the land lit by the moon. The
 * moon lights nothing gold: whatever the sun lit brightest steps down its
 * ramp toward the middle, while the middle tones and the shade keep their
 * own colours, so the maple stays orange and crimson, the grass green, and
 * each keeps its light and shade. Then the moon's colour over the lot,
 * dimmer and a little cooler. Nothing changes its colour; it's only seen in
 * less light. And the haze the distance fades into: pale blue by day, the
 * night's deeper blue in the evening.
 */
const DUSK_GLSL = /* glsl */ `
  uniform float uDusk;
  uniform vec3 uMoonlight;
  uniform vec3 uSheen;
  uniform vec3 uHaze;
  uniform vec3 uDuskHaze;

  float duskLight(float L) {
    return L - 0.25 * uDusk * smoothstep(0.45, 1.0, L);
  }
  vec3 duskTone(vec3 col) {
    return col * mix(vec3(1.0), uMoonlight, uDusk);
  }
  vec3 haze() {
    return mix(uHaze, uDuskHaze, uDusk);
  }
`;

/**
 * The light left at `p` once the leaf masses have had their say: 1 in sun,
 * low where any mass stands in its way. A mass doesn't shade itself (`self`)
 * — the turn of its own surface already does that — and foliage is never
 * wholly opaque.
 *
 * In the evening, the moon's light: it's behind the eye, so it falls softly
 * on whatever faces the eye and the moon, wherever no other mass is in its
 * way, and the near side of the crown is lit a little more than the rest.
 */
const LOBES_GLSL = /* glsl */ `
  #define MAX_LOBES ${MAX_LOBES}
  uniform vec3 uSun;
  uniform vec3 uMoonDir;
  uniform vec4 uLobes[MAX_LOBES];

  // How far the masses stand between p and a light that way: 0 open to it, 1 behind one.
  float lobeCover(vec3 p, float self, vec3 dir) {
    float cover = 0.0;
    for (int i = 0; i < MAX_LOBES; i++) {
      if (abs(float(i) - self) < 0.5) continue;
      vec4 b = uLobes[i];
      vec3 oc = b.xyz - p;
      float t = dot(oc, dir);
      if (t <= 0.0) continue;
      float miss = length(oc - dir * t) / b.w;
      cover = max(cover, 1.0 - smoothstep(0.62, 0.96, miss));
    }
    return cover;
  }

  float lobeShadow(vec3 p, float self) {
    return 1.0 - 0.78 * lobeCover(p, self, uSun);
  }

  float moonLight(vec3 n, vec3 p, float self) {
    return smoothstep(0.0, 0.85, dot(n, uMoonDir)) * (1.0 - lobeCover(p, self, uMoonDir));
  }
`;

/**
 * The crown's shadow on the grass, 0 in sun to 1 in full shade: one shape,
 * its edge wavering like leaves. It's cast as if onto level ground at the
 * tree's foot, from a sun a little higher than the one lighting the scene,
 * so it pools under the crown as a noon shadow does and the knoll falling
 * away never drags it out of shape. Inside it, small round spots of sun
 * where light finds a way through the leaves, shimmering as they move.
 * Needs the lobes, the noise and uTime.
 */
const CAST_GLSL = /* glsl */ `
  uniform vec3 uCastSun;
  uniform vec3 uShadowCentre;
  uniform float uShadowReach;

  float crownShadow(vec2 xz) {
    vec2 rel = xz - uShadowCentre.xz;
    if (dot(rel, rel) > uShadowReach * uShadowReach) return 0.0;
    vec3 q = vec3(xz.x, 0.0, xz.y);
    float edge = (noise2(xz * 2.4) - 0.5) * 0.16 + (noise2(xz * 6.3 + 4.1) - 0.5) * 0.07;
    float cover = 0.0;
    for (int i = 0; i < MAX_LOBES; i++) {
      vec4 b = uLobes[i];
      vec3 oc = b.xyz - q;
      float t = dot(oc, uCastSun);
      if (t <= 0.0) continue;
      float miss = length(oc - uCastSun * t) / b.w + edge;
      cover = max(cover, 1.0 - smoothstep(0.84, 0.9, miss));
    }
    return cover;
  }

  float dapple(vec2 xz) {
    vec2 g = xz / 0.55;
    vec2 cell = floor(g);
    float h = hash12(cell);
    if (h > 0.42) return 0.0;
    vec2 at = 0.22 + 0.56 * vec2(hash12(cell + 7.1), hash12(cell + 3.7));
    float r = (0.08 + 0.1 * hash12(cell + 1.3)) * (0.9 + 0.1 * sin(uTime * 2.2 + h * 40.0));
    return 1.0 - smoothstep(r - 0.03, r, length(fract(g) - at));
  }

  float groundShade(vec2 xz) {
    float shade = crownShadow(xz);
    return shade * (1.0 - 0.85 * dapple(xz) * smoothstep(0.5, 1.0, shade));
  }

  // How much light the grass gets. The hills are gentle and the sun is high,
  // so every slope meets it at much the same angle: stretch what difference
  // there is, so a slope turned toward the sun reads lighter than one turned
  // away — but keep that within the light tones, so only a real shadow is
  // ever painted dark.
  float grassLight(vec3 normal, float shade) {
    float form = smoothstep(0.45, 1.0, dot(normalize(normal), uSun));
    return mix(mix(0.56, 0.9, form), 0.36, 0.8 * shade);
  }
`;

/* ─── Leaves ───────────────────────────────────────────────────── */

/**
 * The crown: every card turned to face the eye and shaded by its mass, the
 * leaf shapes kept full as their texture shrinks into its mipmaps. The cards
 * flutter together, in a slow wave across the crown, so neighbouring leaves
 * turn as one and never open and shut gaps between them.
 */
export function makeLeafMaterial(u: SceneUniforms, atlas: THREE.Texture) {
  return new THREE.ShaderMaterial({
    uniforms: { ...u, uAtlas: { value: atlas } },
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute vec3 aCenter;
      attribute vec3 aNormal;
      attribute vec4 aLeaf;  // size, roll, a random number, atlas tile
      attribute vec3 aShade; // ambient occlusion, which mass, which clump
      uniform float uDusk;
      ${SWAY_GLSL}
      ${LOBES_GLSL}
      varying vec2 vUv;
      varying vec3 vLight;
      varying float vRand;
      varying float vClump;
      varying float vMoon;

      void main() {
        vec3 c = aCenter + sway(aCenter);
        // Each card flutters a little about its own centre, more as a gust blows,
        // in step with its neighbours.
        float wave = uTime * (3.2 + aLeaf.z * 0.6) + dot(aCenter, vec3(1.3, 0.9, 1.1)) + aLeaf.z * 1.5;
        float roll = aLeaf.y + sin(wave) * (0.05 + 0.2 * uGust);
        vec2 corner = position.xy;
        vec4 mv = modelViewMatrix * vec4(c, 1.0);
        mv.xy += mat2(cos(roll), sin(roll), -sin(roll), cos(roll)) * corner * aLeaf.x;
        gl_Position = projectionMatrix * mv;

        vUv = (vec2(mod(aLeaf.w, 2.0), floor(aLeaf.w / 2.0)) + corner + 0.5) * 0.5;
        vLight = vec3(dot(aNormal, uSun), lobeShadow(c, aShade.y), aShade.x);
        vRand = aLeaf.z;
        vClump = aShade.z;
        // In the evening, the moon's light on the near side of the crown; less deep among the leaves.
        vMoon = 0.0;
        if (uDusk > 0.0) vMoon = uDusk * aShade.x * moonLight(aNormal, c, aShade.y);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uAtlas;
      uniform vec3 uLeaf[4];
      uniform vec3 uLeafAlt[4];
      varying vec2 vUv;
      varying vec3 vLight;
      varying float vRand;
      varying float vClump;
      varying float vMoon;
      ${RAMP_GLSL}
      ${DUSK_GLSL}

      void main() {
        vec4 tex = texture2D(uAtlas, vUv);
        vec2 texel = vUv * ${LEAF_ATLAS_SIZE.toFixed(1)};
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        if (tex.a * (1.0 + mip * 0.22) < 0.5) discard;

        float direct = clamp((vLight.x + 0.45) / 1.45, 0.0, 1.0) * mix(0.25, 1.0, vLight.y);
        float L = mix(0.2, 1.0, direct) * mix(0.3, 1.0, vLight.z);
        // No two leaves quite alike: a nudge per card, and per leaf within it.
        float id = tex.g;
        L += (id - 0.5) * 0.09 + (vRand - 0.5) * 0.06;
        L = duskLight(L * (0.55 + 0.47 * tex.r));
        float hue = smoothstep(0.5, 0.9, fract(id * 3.7 + vRand * 1.3));
        vec3 col = mix(ramp(L, uLeaf[0], uLeaf[1], uLeaf[2], uLeaf[3]),
                       ramp(L, uLeafAlt[0], uLeafAlt[1], uLeafAlt[2], uLeafAlt[3]), hue);
        // Where the moon catches them, the same colours in a little more light, touched with its pale cool.
        col = mix(duskTone(col) * (1.0 + 0.3 * vMoon), uSheen, 0.06 * vMoon);
        // Which clump this is, in alpha, for the ink pass: leaves are even numbers, anything else 255.
        gl_FragColor = vec4(col, (vClump + 1.0) * 2.0 / 255.0);
      }
    `,
  });
}

/**
 * The heart of each leaf mass: a dark ball of foliage inside it, swaying with
 * it, so wherever the leaves part the eye meets more leaves in shade, never a
 * pinhole of sky that would twinkle as the crown moves.
 */
export function makeCoreMaterial(u: SceneUniforms) {
  return new THREE.ShaderMaterial({
    uniforms: { ...u },
    vertexShader: /* glsl */ `
      ${SWAY_GLSL}
      varying vec3 vWorld;
      varying vec3 vNormal;

      void main() {
        vec3 centre = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        vWorld = (instanceMatrix * vec4(position, 1.0)).xyz + sway(centre);
        vNormal = normalize(mat3(instanceMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uLeaf[4];
      varying vec3 vWorld;
      varying vec3 vNormal;
      ${NOISE_GLSL}
      ${LOBES_GLSL}
      ${RAMP_GLSL}
      ${DUSK_GLSL}

      void main() {
        float direct = clamp((dot(normalize(vNormal), uSun) + 0.45) / 1.45, 0.0, 1.0) * mix(0.25, 1.0, lobeShadow(vWorld, -1.0));
        // Deep in the crown it's all shade, broken up a little like leaves.
        float L = duskLight(mix(0.2, 1.0, direct) * 0.5 * (0.85 + 0.3 * noise3(vWorld * 2.5)));
        gl_FragColor = vec4(duskTone(ramp(L, uLeaf[0], uLeaf[1], uLeaf[2], uLeaf[3])), 1.0);
      }
    `,
  });
}

/**
 * A leaf blown free: a cupped blade, lit on whichever face meets the sun and glowing through the other, as it hangs
 * among the others; and as it lets go (uHolo), a hologram (DIGITAL.hologram): see-through, a cool light running
 * through a rainbow's colours as it turns, brightest at its edges, drawn in fine scanlines that crawl up it,
 * flickering, and now and then slices of it slipping sideways and its colours splitting. Drawn after the solid scene;
 * it marks the depth only while it's a leaf, so the ink passes a hologram by.
 */
export function makeLooseLeafMaterial(u: SceneUniforms, atlas: THREE.Texture) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...u,
      uAtlas: { value: atlas },
      uTint: { value: 0 },
      uShadow: { value: 1 },
      uBend: { value: 0.35 },
      uFlutter: { value: 0 },
      uSeed: { value: 0 },
      uHolo: { value: 0 },
      uHoloColour: { value: rgb(DIGITAL.hologram.colour) },
      uSplit: { value: DIGITAL.split.map((c) => rgb(c)) },
    },
    side: THREE.DoubleSide,
    transparent: true,
    blending: THREE.CustomBlending,
    blendSrc: THREE.SrcAlphaFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.ZeroFactor,
    blendDstAlpha: THREE.OneFactor,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uBend;
      uniform float uFlutter;
      uniform float uSeed;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorld;

      void main() {
        vec3 p = position;
        // Cupped along the midrib, and rippling as it's buffeted.
        float k = uBend;
        float ripple = sin(uTime * 9.0 + uSeed * 20.0 + p.y * 5.0) * 0.06 * uFlutter;
        p.z += k * p.x * p.x + ripple * (p.y + 0.5);
        vec3 n = normalize(vec3(-2.0 * k * p.x, -0.3 * ripple, 1.0));
        vNormalW = normalize(mat3(modelMatrix) * n);
        vUv = uv * 0.5;
        vec4 w = modelMatrix * vec4(p, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uAtlas;
      uniform vec3 uSun;
      uniform vec3 uLeaf[4];
      uniform vec3 uLeafAlt[4];
      uniform float uTint;
      uniform float uShadow;
      uniform float uTime;
      uniform float uSeed;
      uniform float uHolo;
      uniform float uGlitchOn;
      uniform vec3 uHoloColour;
      uniform vec3 uSplit[2];
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorld;
      ${NOISE_GLSL}
      ${RAMP_GLSL}
      ${DUSK_GLSL}

      // How much of the leaf is at uv, and nothing off its own tile of the atlas.
      float cover(vec2 uv) {
        return texture2D(uAtlas, uv).a * step(0.0, min(uv.x, uv.y)) * step(max(uv.x, uv.y), 0.5);
      }

      void main() {
        vec2 texel = vUv * ${LEAF_ATLAS_SIZE.toFixed(1)};
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        float full = 1.0 + mip * 0.22;
        // A hologram's beats: on a few, slices of it slip sideways and its colours split.
        float beat = floor(uTime * ${DIGITAL.hologram.beats.toFixed(1)});
        float glitch = uHolo * uGlitchOn * step(1.0 - ${DIGITAL.hologram.glitch.toFixed(2)}, hash12(vec2(beat, uSeed * 97.0)));
        vec2 uv = vUv;
        float slice = floor(vUv.y * 14.0);
        uv.x += glitch * step(0.5, hash12(vec2(slice * 3.1, beat))) * (hash12(vec2(slice, beat + uSeed * 13.0)) - 0.5) * 0.12;
        vec4 tex = texture2D(uAtlas, uv) * step(0.0, min(uv.x, uv.y)) * step(max(uv.x, uv.y), 0.5);

        vec3 n = normalize(vNormalW) * (gl_FrontFacing ? 1.0 : -1.0);
        float ndl = dot(n, uSun);
        // A leaf is thin: sun on one face shows through the other. Out in the
        // open the whole bright sky lights it too, so it never goes dark.
        float direct = clamp(max(ndl, -ndl * 0.45), 0.0, 1.0) * mix(0.3, 1.0, uShadow);
        float L = duskLight(mix(0.46, 1.02, direct) * (0.55 + 0.47 * tex.r));
        vec3 leaf = mix(ramp(L, uLeaf[0], uLeaf[1], uLeaf[2], uLeaf[3]),
                        ramp(L, uLeafAlt[0], uLeafAlt[1], uLeafAlt[2], uLeafAlt[3]), uTint);
        // The underside is paler.
        if (!gl_FrontFacing) leaf = mix(leaf, uLeafAlt[3], 0.14);
        leaf = duskTone(leaf);
        if (uHolo <= 0.0) {
          if (tex.a * full < 0.5) discard;
          gl_FragColor = vec4(leaf, 1.0);
          return;
        }

        // The hologram: brightest where the leaf thins out to its edge; its colour round a rainbow as it turns to and
        // from the eye, along it, and in time; in scanlines crawling up it; flickering, and now and then all but gone.
        float e = 0.018;
        float edge = 1.0 - min(min(cover(uv + vec2(e, 0.0)), cover(uv - vec2(e, 0.0))), min(cover(uv + vec2(0.0, e)), cover(uv - vec2(0.0, e))));
        float facing = abs(dot(n, normalize(cameraPosition - vWorld)));
        float hue = uSeed + uTime * 0.25 + (1.0 - facing) * 1.3 + vUv.y * 1.4 + tex.r * 0.4;
        vec3 rainbow = 0.5 + 0.5 * cos(6.2832 * (hue + vec3(0.0, 0.33, 0.67)));
        vec3 holo = mix(uHoloColour, rainbow, 0.75) * (0.85 + 0.3 * tex.r);
        // Half its own colour still, the orange or the green of the leaf it was.
        holo = mix(holo, leaf * 1.15, 0.5);
        holo = mix(holo, vec3(0.92, 1.0, 1.0), 0.6 * edge);
        float crawl = uTime * 36.0 * uGlitchOn;
        float scan = 0.78 + 0.22 * step(0.5, fract((gl_FragCoord.y - crawl) / 3.0));
        float flick = hash12(vec2(beat * 1.7, uSeed));
        float flicker = mix(1.0, (flick < 0.05 ? 0.25 : 0.8 + 0.2 * flick), uGlitchOn);
        float alpha = (0.88 + 0.12 * edge) * scan * flicker;
        // Where it has slipped, a magenta copy one side of it and a cyan the other.
        vec3 col = holo;
        if (tex.a * full < 0.5) {
          float k = 0.03;
          if (glitch > 0.0 && cover(uv - vec2(k, 0.0)) * full >= 0.5) col = uSplit[0];
          else if (glitch > 0.0 && cover(uv + vec2(k, 0.0)) * full >= 0.5) col = uSplit[1];
          else discard;
          alpha = 0.75 * flicker;
        }
        gl_FragColor = vec4(mix(leaf, col, uHolo), mix(1.0, alpha, uHolo));
      }
    `,
  });
}

/* ─── Wood ─────────────────────────────────────────────────────── */

export function makeWoodMaterial(u: SceneUniforms) {
  return new THREE.ShaderMaterial({
    uniforms: { ...u, uBark: { value: ramp(SCENE_COLOURS.bark) }, uGirth: { value: TREE.roomGirth } },
    vertexShader: /* glsl */ `
      attribute vec2 aBark;
      // Out from the trunk's (or a stem's) own line to this point on its bark; nothing elsewhere on the tree.
      attribute vec3 aGirth;
      uniform float uGirth;
      ${SWAY_GLSL}
      varying vec3 vWorld;
      varying vec3 vNormal;
      varying vec2 vBark;

      void main() {
        // The air stilled, in a section's room, the trunk widens, so the tree reads as sturdy standing small.
        vec4 w = modelMatrix * vec4(position + aGirth * (uGirth * uCalm) + sway(position), 1.0);
        vWorld = w.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vBark = aBark;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uBark[4];
      varying vec3 vWorld;
      varying vec3 vNormal;
      varying vec2 vBark;
      ${NOISE_GLSL}
      ${LOBES_GLSL}
      ${RAMP_GLSL}
      ${DUSK_GLSL}

      void main() {
        vec3 n = normalize(vNormal);
        float direct = clamp((dot(n, uSun) + 0.3) / 1.3, 0.0, 1.0);
        float sh = lobeShadow(vWorld, -1.0);
        // Flecks of sun that find their way down through the leaves.
        float fleck = smoothstep(0.72, 0.82, noise3(vWorld * 9.0 + vec3(uTime * 0.35, 0.0, uTime * 0.1)));
        sh = max(sh, fleck * 0.45);
        float L = mix(0.22, 1.0, direct * sh);
        // Bark runs in long ridges up the trunk and along every limb.
        L *= 0.86 + 0.26 * noise2(vec2(vBark.y * 24.0, vBark.x * 1.7));
        // Darker where the roots go into the grass.
        L *= mix(0.6, 1.0, smoothstep(-0.15, 0.7, vWorld.y));
        // In the evening, the moon's light on the near side of the trunk and the limbs.
        float moon = 0.0;
        if (uDusk > 0.0) moon = uDusk * moonLight(n, vWorld, -1.0);
        vec3 col = duskTone(ramp(duskLight(L), uBark[0], uBark[1], uBark[2], uBark[3])) * (1.0 + 0.25 * moon);
        gl_FragColor = vec4(mix(col, uSheen, 0.06 * moon), 1.0);
      }
    `,
  });
}

/* ─── Ground ───────────────────────────────────────────────────── */

/**
 * The grass. Painted in soft patches; the tree's shadow pooled beneath it,
 * spotted with sun; and in a gust, brighter bands running through it as the
 * blades bend and catch the light. And painted into it, the lake between the
 * knoll and the far hill.
 */
export function makeGroundMaterial(u: SceneUniforms, shadowCentre: THREE.Vector3, shadowReach: number, woods: THREE.Texture) {
  const water = (w: { deep: string; body: string; shallow: string; foam: string; crest: string }) =>
    [w.deep, w.body, w.shallow, w.foam, w.crest].map((c) => rgb(c));
  return new THREE.ShaderMaterial({
    uniforms: {
      ...u,
      uShore: { value: SHORE.points },
      uShoreBox: { value: SHORE.box },
      uLakeLevel: { value: SHORE.level },
      uWater: { value: water(SCENE_COLOURS.water) },
      uDuskWater: { value: water(EVENING.water) },
      uBank: { value: rgb(SCENE_COLOURS.bank) },
      uLake: { value: new THREE.Vector2(LAKE.drift, EYE.y - SHORE.level) },
      uSparkles: { value: new THREE.Vector4(LAKE.sparkles.cell, LAKE.sparkles.chance, LAKE.sparkles.every, LAKE.sparkles.flash) },
      uSparkleSize: { value: LAKE.sparkles.size },
      tWoods: { value: woods },
      uWoodsSpan: { value: WOODS_LINE.span },
      uEye: { value: new THREE.Vector2(EYE.x, EYE.z) },
      uEvergreen: { value: ramp(SCENE_COLOURS.evergreen) },
      uShadowCentre: { value: shadowCentre },
      uShadowReach: { value: shadowReach },
      uLook: { value: new THREE.Vector2(LOOK.x, LOOK.z) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      varying vec3 vNormal;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        vNormal = normal;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uGust;
      uniform vec3 uGrass[4];
      uniform vec3 uGrassPatch;
      uniform vec3 uGrove[4];
      uniform vec3 uEvergreen[4];
      // The lake's colours by day and by night: deep, body, shallows, foam, crests.
      uniform vec3 uWater[5];
      uniform vec3 uDuskWater[5];
      // The earth of its bank.
      uniform vec3 uBank;
      // How fast its ripples drift, and how high the shot's eye stands over it.
      uniform vec2 uLake;
      // Its sparkles: cell, chance, every, flash (LAKE.sparkles); and how big, in pixels.
      uniform vec4 uSparkles;
      uniform float uSparkleSize;
      // The land behind the lake, bearing by bearing (WOODS_LINE), and the eye it's measured from.
      uniform sampler2D tWoods;
      uniform float uWoodsSpan;
      uniform vec2 uEye;
      // The shot's own line, level: the way the near blades run, and what the lake's ripples and sparkles are laid
      // out by.
      uniform vec2 uLook;
      varying vec3 vWorld;
      varying vec3 vNormal;
      ${NOISE_GLSL}
      ${GUST_GLSL}
      ${LOBES_GLSL}
      ${CAST_GLSL}
      ${LAKE_GLSL}
      ${RAMP_GLSL}
      ${DUSK_GLSL}

      // A sparkle of sun on the lake, if this patch has one now: a four-pointed star, its heart white, its long arms
      // running twice through the colours of a rainbow round its heart, and on out along each arm and as it turns. It
      // swells and turns as it flashes, and goes. g is where p falls on the sparkles' grid; gx and gy, how a
      // pixel's step moves it.
      vec3 sparkle(vec2 g, vec2 gx, vec2 gy) {
        vec2 cell = floor(g);
        float tt = uTime / uSparkles.z + hash12(cell + 0.37) * 7.0;
        float slot = floor(tt);
        float chance = uSparkles.y * (1.0 + 2.0 * uGust) * (1.0 - uDusk);
        if (hash12(cell + slot * 1.7 + 0.11) >= chance) return vec3(0.0);
        float at = 0.2 + 0.6 * hash12(cell + slot * 3.1 + 0.53);
        // Through the flash, -0.5 to 0.5.
        float k = (fract(tt) - at) * uSparkles.z / uSparkles.w;
        float flash = clamp(1.0 - abs(k) * 2.0, 0.0, 1.0);
        flash = flash * flash * (3.0 - 2.0 * flash);
        if (flash <= 0.0) return vec3(0.0);
        vec2 centre = cell + 0.3 + 0.4 * vec2(hash12(cell + slot * 5.3 + 0.29), hash12(cell + slot * 2.9 + 0.71));
        // How far from its heart, in pixels.
        vec2 d = g - centre;
        vec2 q = vec2(gy.y * d.x - gy.x * d.y, gx.x * d.y - gx.y * d.x) / (gx.x * gy.y - gy.x * gx.y);
        float spin = (hash12(cell + slot * 6.1) - 0.5) * 0.6 + k * 0.9;
        q = mat2(cos(spin), sin(spin), -sin(spin), cos(spin)) * q;
        q *= 9.0 / (uSparkleSize * mix(0.35, 1.0, flash) * mix(0.75, 1.2, hash12(cell + slot * 8.3)));
        float r = length(q);
        float arms = exp(-abs(q.y) * 1.6 - abs(q.x) * 0.28) + exp(-abs(q.x) * 1.6 - abs(q.y) * 0.28);
        vec2 x = vec2(q.x + q.y, q.x - q.y) * 0.7071;
        float glints = 0.45 * (exp(-abs(x.y) * 1.6 - abs(x.x) * 0.75) + exp(-abs(x.x) * 1.6 - abs(x.y) * 0.75));
        float core = exp(-r * r * 0.8);
        float halo = exp(-r * r * 0.15);
        float hue = hash12(cell + slot * 9.1) + atan(q.y, q.x) / 3.1416 + r * 0.11 + uTime * 0.9;
        vec3 rainbow = 0.5 + 0.5 * cos(6.2832 * (hue + vec3(0.0, 0.33, 0.67)));
        return flash * (vec3(1.0) * core + rainbow * (1.25 * arms + 0.75 * glints + 0.3 * halo));
      }

      // The wavelets at a point drift across and out_ along the shot's line, as a crest's light (x) and its trough's
      // shade (y): short strokes lying across the view, thinning to nothing at their ends, each rising, stretching out
      // and fading over a few seconds at its own moment as it drifts with the wind, a fainter trough just nearer than
      // its crest. In cells that narrow with distance as the lake does, the rows out toward the far shore set off from
      // one another so they never line up; and faded where a row's too fine to hold them. pv is how far a pixel's step
      // goes across the rows.
      vec2 wavelets(float drift, float out_, float pv) {
        float v = log(out_) * ${LAKE.wavelets.rows.toFixed(1)};
        float row = floor(v);
        float u = drift / ${LAKE.wavelets.across.toFixed(2)} + hash12(vec2(row, 4.1)) * 9.0;
        vec2 cell = vec2(floor(u), row);
        float tt = uTime / ${LAKE.wavelets.every.toFixed(2)} + hash12(cell + 0.73) * 5.0;
        float slot = floor(tt);
        float a = fract(tt);
        // Where the wind's ruffling the water: patches that drift through, and more everywhere in a gust.
        float ruffle = smoothstep(0.25, 0.7, noise2(vec2(drift * 0.035, out_ * 0.05) + uTime * vec2(0.0, 0.03) + 21.0));
        float chance = ${LAKE.wavelets.chance.toFixed(2)} * mix(0.35, 1.3, ruffle) * (1.0 + uGust);
        if (hash12(cell + slot * 3.7 + 0.19) >= chance) return vec2(0.0);
        // Its middle and how far it reaches, in the cell: it lengthens as it rises, and it bobs a little as it goes.
        float cx = 0.3 + 0.4 * hash12(cell + slot * 1.3 + 0.41);
        float reach = min(cx, 1.0 - cx) * mix(0.55, 1.0, hash12(cell + slot * 2.3 + 0.67)) * mix(0.45, 1.0, smoothstep(0.0, 0.45, a));
        float x = (fract(u) - cx) / reach;
        if (abs(x) >= 1.0) return vec2(0.0);
        float taper = sqrt(1.0 - x * x);
        float cy = 0.55 + 0.15 * hash12(cell + slot * 4.9 + 0.23) + 0.03 * x * x;
        // From it, in pixels, the far side positive.
        float d = (fract(v) - cy) / pv;
        float rowPx = 1.0 / pv;
        float life = sin(3.1416 * a);
        life *= life * smoothstep(2.0, 3.5, rowPx);
        float w = 0.35 + 0.45 * taper;
        float crest = (1.0 - smoothstep(w - 0.5, w + 0.5, abs(d))) * taper;
        float trough = (1.0 - smoothstep(0.1, 0.9, abs(d + 1.7))) * taper * smoothstep(4.0, 6.0, rowPx);
        return vec2(crest, trough) * life;
      }

      // The lake at p, as a game paints water. inward is how far in from the shore, in metres, and shore the same
      // in pixels; face, which way the shore faces: 1 along the far shore, -1 the near; dx and dy, how a pixel's step
      // moves p.
      vec3 lakeColour(vec2 p, float inward, float shore, float dist, float face, vec2 dx, vec2 dy) {
        vec3 deep = mix(uWater[0], uDuskWater[0], uDusk);
        vec3 body = mix(uWater[1], uDuskWater[1], uDusk);
        vec3 shallow = mix(uWater[2], uDuskWater[2], uDusk);
        vec3 foam = mix(uWater[3], uDuskWater[3], uDusk);
        vec3 crest = mix(uWater[4], uDuskWater[4], uDusk);
        // Where p lies from the shot's eye, across and out, the ripples drifting across with the wind.
        vec2 rel = p - uEye;
        float across = dot(rel, vec2(-uLook.y, uLook.x));
        float out_ = dot(rel, uLook);
        float drift = across - uTime * uLake.x;

        // Full to its banks: a narrow band of turquoise at the very edge, then blue, deepest out in the middle; and
        // farther off, where the eye looks across it, a little more of the sky's light.
        vec3 col = mix(shallow, body, smoothstep(0.0, 1.0, min(inward / 4.0, shore / 7.0)));
        col = mix(col, deep, smoothstep(8.0, 40.0, inward) * 0.7);
        col = mix(col, crest, smoothstep(100.0, 175.0, dist) * 0.22);
        // The ripples: soft lighter patches, and over them, the wind's small wavelets.
        float n = noise2(vec2(drift * 0.08, out_ * 0.07)) * 0.65 + noise2(vec2(drift * 0.19 + 7.0, out_ * 0.16 + 3.0) + uTime * 0.04) * 0.35;
        col = mix(col, crest, smoothstep(0.58, 0.64, n) * 0.18);
        float pv = ${LAKE.wavelets.rows.toFixed(1)} * length(vec2(dot(dx, uLook), dot(dy, uLook))) / out_;
        vec2 ripple = wavelets(drift, out_, pv);
        col *= 1.0 - 0.14 * ripple.y;
        col = mix(col, mix(crest, foam, 0.45), ripple.x * (0.75 + 0.2 * uGust));
        // The woods mirrored along the far shore: a band of deeper blue, its edge following their crowns and
        // wavering on the ripples.
        vec3 V = normalize(cameraPosition - vWorld);
        float el = degrees(asin(V.y)) + (n - 0.5) * 1.6;
        vec2 w = p - normalize(V.xz) * 50.0 - uEye;
        float bearing = degrees(atan(dot(w, vec2(-uLook.y, uLook.x)), dot(w, uLook)));
        vec4 line = texture2D(tWoods, vec2(bearing / (2.0 * uWoodsSpan) + 0.5, 0.5));
        float woods = degrees(atan(line.r * 24.0 - 8.0 - uLakeLevel, max(100.0 + line.g * 400.0 - length(rel), 4.0)));
        vec3 trees = mix(ramp(0.5, uEvergreen[0], uEvergreen[1], uEvergreen[2], uEvergreen[3]),
                         ramp(0.5, uGrove[0], uGrove[1], uGrove[2], uGrove[3]), smoothstep(0.3, 0.6, line.a));
        col = mix(col, mix(deep * 0.85, duskTone(trees), 0.3), smoothstep(2.5, 5.0, woods - el) * 0.75);
        // Under the near shore, the water lies in the shade of the bank it's sunk below.
        col *= 1.0 - 0.25 * smoothstep(0.15, 0.6, -face) * (1.0 - smoothstep(0.0, 3.0, shore));
        // A soft gleam where the water meets the bank, and fainter, a little way out, a ripple lapping in and out.
        float lap = 5.0 + 2.0 * sin(uTime * 1.2 + across * 0.12);
        float gleam = max(0.3 * (1.0 - smoothstep(0.0, 1.8, shore)), 0.2 * (1.0 - smoothstep(0.0, 1.2, abs(shore - lap))));
        return mix(col, foam, gleam);
      }

      void main() {
        vec2 p = vWorld.xz;
        // How a step of one pixel moves across the ground, for measuring the lake's shore in pixels. Measured here,
        // where every pixel takes the same path, so it holds right to the edge of the lake's box.
        vec2 dx = dFdx(p);
        vec2 dy = dFdy(p);
        // Where p falls on the lake's sparkles' grid: across and up the view from the shot's eye, in cells of about
        // the same size anywhere on the lake, drifting with its ripples; and how a pixel's step moves it.
        vec2 rel = p - uEye;
        float out_ = max(dot(rel, uLook), 1.0);
        vec2 g = vec2(dot(rel, vec2(-uLook.y, uLook.x)) - uTime * uLake.x, uLake.y) / (out_ * uSparkles.x);
        vec2 gx = dFdx(g);
        vec2 gy = dFdy(g);

        float shade = groundShade(p);
        float foot = smoothstep(0.4, 1.8, length(p));
        float wave = gustWave(p);

        float L = grassLight(vNormal, shade) * mix(0.72, 1.0, foot);
        vec3 toEye = cameraPosition - vWorld;
        float dist = length(toEye);
        float mottle = fbm2(p * 0.09);
        // How steeply the eye looks down into the grass: 1 near by, where it sees down between the blades, 0 far
        // off, where it sees only across their tops.
        float into = smoothstep(0.04, 0.3, dot(toEye / dist, normalize(vNormal)));
        L = duskLight(L + (mottle - 0.5) * 0.09 + wave * 0.12);

        vec3 col = ramp(L, uGrass[0], uGrass[1], uGrass[2], uGrass[3]);
        col = mix(col, uGrassPatch, smoothstep(0.55, 0.8, mottle) * 0.3 * (1.0 - shade));
        // Near by, the blades themselves: short upright dabs a shade lighter or darker, laid over the painted colour
        // rather than moving it along its ramp, and gone before they'd be too fine to draw.
        vec2 bp = vec2(dot(p, vec2(-uLook.y, uLook.x)) * 16.0, dot(p, uLook) * 2.5);
        float blades = noise2(bp) * 0.6 + noise2(bp * 2.3 + 5.3) * 0.4;
        float fine = 1.0 - smoothstep(0.12, 0.5, max(fwidth(bp.x), fwidth(bp.y)));
        col *= 1.0 + (blades - 0.5) * 0.11 * fine * into;
        // Seen across, a field shows the sheen along its blades: paler and a little less green the farther it runs,
        // where near by it's deep among them. Less of it under the moon.
        vec3 sheen = mix(col, vec3(dot(col, vec3(0.3, 0.55, 0.15))), 0.3) * 1.12;
        col = mix(col, sheen, (1.0 - into) * (1.0 - shade) * 0.42 * (1.0 - 0.5 * uDusk));
        col = duskTone(col);

        // The lake: water within its shore, on the level plain only, and the bank about it darker, wet.
        vec3 glow = vec3(0.0);
        float wet = 0.0;
        if (all(greaterThan(p, uShoreBox.xy)) && all(lessThan(p, uShoreBox.zw))) {
          // In from the shore, the shore swaying in long, soft curves, so it's never a straight line: the land easing
          // out into the water here and there, never the water out toward the woods; more of it, in metres, the
          // farther off, so the far shore sways about as much on the screen as the near. And the same in pixels, from
          // how far a pixel's step goes across it.
          vec2 n;
          float sway = mix(1.5, 10.0, smoothstep(70.0, 170.0, length(p - uEye)));
          float inward = lakeAt(p, n) - (noise2(p * 0.045) * 1.6 + noise2(p * 0.1 + 3.0) * 0.4) * sway;
          float fw = max(abs(dot(dx, n)) + abs(dot(dy, n)), 1e-3);
          float shore = inward / fw;
          // Which way the shore faces: 1 where the water lies below it on the screen, the far shore, seen across the
          // lake; -1 where it lies above, the near shore.
          float face = clamp(-dot(dy, n) / fw, -1.0, 1.0);
          float level = 1.0 - smoothstep(uLakeLevel, uLakeLevel + 0.3, vWorld.y);
          float land = (1.0 - step(0.0, shore)) * level;
          // The water sits an inch or two below the grass, full to its banks. The grass meets it in a fine line of
          // shade; and along the far shore the face of the bank shows above the water, a thin strip of earth.
          col *= 1.0 - 0.16 * land * (1.0 - smoothstep(0.0, 2.5, -shore));
          float bank = land * smoothstep(0.15, 0.6, face) * (1.0 - smoothstep(1.5, 3.5, -shore));
          col = mix(col, duskTone(uBank) * mix(0.78, 1.0, smoothstep(0.0, 3.0, -shore)), bank * 0.85);
          // Worked out all about the shore, in the water or not, so the ripples' fine lines are measured alike on
          // every pixel there.
          wet = smoothstep(-1.6, 1.6, shore) * level;
          col = mix(col, lakeColour(p, inward, shore, dist, face, dx, dy), wet);
          glow = sparkle(g, gx, gy) * wet * smoothstep(5.0, 9.0, shore);
        }
        // The air between, lighter over the water, so the lake keeps its blue; and the sparkles through it undimmed.
        col = mix(col, haze(), smoothstep(30.0, 220.0, dist) * 0.62 * (1.0 - 0.45 * wet));
        gl_FragColor = vec4(min(col + glow, vec3(1.0)), 1.0);
      }
    `,
  });
}

/**
 * The tufts: upright, turned to the eye, lit as the ground they stand on and
 * shaded by the tree, their tips bending downwind — a little always, and
 * over in the gust bands as they pass. As a leaf comes down, some of them
 * glitch (GLITCH_GLSL, TEAR_GLSL): jumped aside, torn into slipping slices
 * and smeared streaks, in blocks, their colours swapped and crushed, split
 * into magenta and cyan, and out of the ink.
 */
export function makeTuftMaterial(u: SceneUniforms, atlas: THREE.Texture, shadowCentre: THREE.Vector3, shadowReach: number) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...u,
      uAtlas: { value: atlas },
      uShadowCentre: { value: shadowCentre },
      uShadowReach: { value: shadowReach },
      uSplit: { value: DIGITAL.split.map((c) => rgb(c)) },
    },
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute vec3 aBase;
      attribute vec3 aNormal;
      attribute vec4 aTuft; // height, atlas cell, a random number, width
      uniform float uTime;
      uniform float uGust;
      ${NOISE_GLSL}
      ${GUST_GLSL}
      ${LOBES_GLSL}
      ${CAST_GLSL}
      ${GLITCH_GLSL}
      varying vec2 vUv;
      varying vec2 vLocal;
      varying float vCell;
      varying vec2 vGlitch;
      varying float vLight;
      varying float vHaze;
      varying float vRand;

      void main() {
        vec3 toEye = cameraPosition - aBase;
        vec3 right = normalize(vec3(toEye.z, 0.0, -toEye.x));
        float h = aTuft.x;
        vec2 c = position.xy;
        float wave = gustWave(aBase.xz);
        float bend = 0.06 + 0.04 * sin(uTime * 1.9 + aBase.x * 0.35 + aBase.z * 0.2) + 0.1 * uGust + 0.45 * wave;
        // Glitched, it jumps aside, stretched or squashed, and its card widens to hold it torn and split apart.
        vec2 g = glitched(aTuft.z);
        float wide = 1.0 + 1.4 * g.x;
        float tall = 1.0 + (g.y - 0.5) * 0.5 * g.x;
        vec3 p = aBase + right * (c.x * wide + (g.y - 0.5) * 0.9 * g.x) * h * aTuft.w + vec3(0.0, c.y * h * tall, 0.0);
        p.x += bend * h * c.y * c.y;
        p.y -= 0.3 * bend * bend * h * c.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        vUv = vec2((aTuft.y + c.x * wide + 0.5) / ${TUFT_ATLAS.tufts.toFixed(1)}, c.y);
        vLocal = vec2(c.x * wide, c.y);
        vCell = aTuft.y;
        vGlitch = g;

        vLight = grassLight(aNormal, groundShade(aBase.xz)) + 0.12 * wave;
        vHaze = smoothstep(30.0, 220.0, distance(aBase, cameraPosition)) * 0.62;
        vRand = aTuft.z;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uAtlas;
      uniform vec3 uGrass[4];
      uniform vec3 uSplit[2];
      varying vec2 vUv;
      varying vec2 vLocal;
      varying float vCell;
      varying vec2 vGlitch;
      varying float vLight;
      varying float vHaze;
      varying float vRand;
      ${RAMP_GLSL}
      ${DUSK_GLSL}
      ${TEAR_GLSL}

      // The tuft's own picture at l, across its card (-0.5 to 0.5) and up it, and nothing off the card.
      vec4 tuftAt(vec2 l) {
        return texture2D(uAtlas, vec2((vCell + l.x + 0.5) / ${TUFT_ATLAS.tufts.toFixed(1)}, l.y)) * step(abs(l.x), 0.5);
      }

      void main() {
        vec2 texel = vUv * vec2(${TUFT_ATLAS.width.toFixed(1)}, ${TUFT_ATLAS.height.toFixed(1)});
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        float full = 1.0 + mip * 0.3;
        bool glitched = vGlitch.x > 0.5;
        float slice = 0.0;
        vec2 l = glitched ? tear(vLocal, vec2(10.0, 7.0), slice) : vLocal;
        vec4 tex = tuftAt(l);
        float L = duskLight(vLight + (tex.r - 0.65) * 0.5 + (tex.g - 0.5) * 0.08 + (vRand - 0.5) * 0.06);
        vec3 col = mix(duskTone(ramp(L, uGrass[0], uGrass[1], uGrass[2], uGrass[3])), haze(), vHaze);
        if (!glitched) {
          if (tex.a * full < 0.5) discard;
          gl_FragColor = vec4(col, 1.0);
          return;
        }
        // A magenta copy of it one side, a cyan the other; and none of it inked (253 in alpha).
        float k = 0.12 + 0.12 * gh(5.0);
        if (tex.a * full < 0.5) {
          if (tuftAt(l - vec2(k, 0.0)).a * full >= 0.5) col = uSplit[0];
          else if (tuftAt(l + vec2(k, 0.0)).a * full >= 0.5) col = uSplit[1];
          else discard;
        } else {
          col = corrupt(col, slice);
        }
        gl_FragColor = vec4(col, 253.0 / 255.0);
      }
    `,
  });
}

/**
 * Daisies: petals round a yellow eye — pastel pink or yellow, and out on
 * the far hill white too — lit as the grass they stand in, on green stems;
 * their heads nod in the breeze and lean over as the gust bands run through.
 * Far ones fade into the haze like everything else. As a leaf comes down,
 * some of them glitch, as the tufts do.
 */
export function makeDaisyMaterial(u: SceneUniforms, atlas: THREE.Texture, shadowCentre: THREE.Vector3, shadowReach: number) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...u,
      uAtlas: { value: atlas },
      uPetal: { value: SCENE_COLOURS.petal.flat().map((c) => rgb(c)) },
      uEye: { value: SCENE_COLOURS.daisyEye.map((c) => rgb(c)) },
      uShadowCentre: { value: shadowCentre },
      uShadowReach: { value: shadowReach },
      uSwayShare: { value: 1 },
      uSplit: { value: DIGITAL.split.map((c) => rgb(c)) },
    },
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute vec3 aBase;
      attribute vec3 aNormal;
      attribute vec4 aFlower; // height, atlas tile, a random number, width
      attribute float aSway;  // 1 for a daisy that sways, 0 for one that stands still
      attribute float aPetal; // its petals: 0 white, 1 pink, 2 yellow
      uniform vec3 uPetal[${SCENE_COLOURS.petal.length * 2}]; // each colour in shade, then in sun
      uniform float uTime;
      uniform float uGust;
      // Of the daisies that sway, the share still swaying: all at home, a few beside a pane. Each eases to a stand
      // as the share passes its random number, so the field calms a flower at a time rather than all at once.
      uniform float uSwayShare;
      ${NOISE_GLSL}
      ${GUST_GLSL}
      ${LOBES_GLSL}
      ${CAST_GLSL}
      ${GLITCH_GLSL}
      varying vec2 vUv;
      varying vec2 vLocal;
      varying float vTile;
      varying vec2 vGlitch;
      varying float vLight;
      varying float vHaze;
      varying vec3 vPetalShade;
      varying vec3 vPetalSun;

      void main() {
        int k = int(aPetal + 0.5) * 2;
        vPetalShade = uPetal[k];
        vPetalSun = uPetal[k + 1];
        vec3 toEye = cameraPosition - aBase;
        vec3 right = normalize(vec3(toEye.z, 0.0, -toEye.x));
        float h = aFlower.x;
        vec2 c = position.xy;
        float wave = gustWave(aBase.xz);
        float sways = aSway * (1.0 - smoothstep(uSwayShare, uSwayShare + 0.03, aFlower.z));
        float bend = sways * (0.07 * sin(uTime * 2.3 + aFlower.z * 9.0 + aBase.x * 0.4) + 0.08 * uGust + 0.4 * wave);
        // Glitched, it jumps aside, stretched or squashed, and its card widens to hold it torn and split apart.
        vec2 g = glitched(aFlower.z);
        float wide = 1.0 + 1.4 * g.x;
        float tall = 1.0 + (g.y - 0.5) * 0.5 * g.x;
        vec3 p = aBase + right * (c.x * wide + (g.y - 0.5) * 0.9 * g.x) * h * aFlower.w + vec3(0.0, c.y * h * tall, 0.0);
        p.x += bend * h * c.y * c.y;
        p.y -= 0.3 * bend * bend * h * c.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        vUv = vec2((aFlower.y + c.x * wide + 0.5) / ${DAISY_ATLAS.tiles.toFixed(1)}, c.y);
        vLocal = vec2(c.x * wide, c.y);
        vTile = aFlower.y;
        vGlitch = g;
        vLight = grassLight(aNormal, groundShade(aBase.xz)) + 0.1 * wave;
        vHaze = smoothstep(30.0, 220.0, distance(aBase, cameraPosition)) * 0.62;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uAtlas;
      uniform vec3 uGrass[4];
      uniform vec3 uEye[2];
      uniform vec3 uSplit[2];
      varying vec2 vUv;
      varying vec2 vLocal;
      varying float vTile;
      varying vec2 vGlitch;
      varying float vLight;
      varying float vHaze;
      varying vec3 vPetalShade;
      varying vec3 vPetalSun;
      ${RAMP_GLSL}
      ${DUSK_GLSL}
      ${TEAR_GLSL}

      // The flower's own picture at l, across its card (-0.5 to 0.5) and up it, and nothing off the card.
      vec4 flowerAt(vec2 l) {
        return texture2D(uAtlas, vec2((vTile + l.x + 0.5) / ${DAISY_ATLAS.tiles.toFixed(1)}, l.y)) * step(abs(l.x), 0.5);
      }

      void main() {
        vec2 texel = vUv * vec2(${DAISY_ATLAS.width.toFixed(1)}, ${DAISY_ATLAS.height.toFixed(1)});
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        float full = 1.0 + mip * 0.3;
        bool glitched = vGlitch.x > 0.5;
        float slice = 0.0;
        vec2 l = glitched ? tear(vLocal, vec2(7.0, 7.0), slice) : vLocal;
        vec4 tex = flowerAt(l);
        float L = duskLight(vLight * (0.6 + 0.45 * tex.r));
        float lit = smoothstep(0.35, 0.8, L);
        vec3 col = tex.g < 0.35 ? ramp(L, uGrass[0], uGrass[1], uGrass[2], uGrass[3])
                 : tex.g < 0.75 ? mix(vPetalShade, vPetalSun, lit)
                 : mix(uEye[0], uEye[1], lit);
        col = mix(duskTone(col), haze(), vHaze);
        if (tex.a * full < 0.5) {
          // Glitched, a magenta copy of it one side, a cyan the other.
          float k = 0.12 + 0.12 * gh(5.0);
          if (glitched && flowerAt(l - vec2(k, 0.0)).a * full >= 0.5) col = uSplit[0];
          else if (glitched && flowerAt(l + vec2(k, 0.0)).a * full >= 0.5) col = uSplit[1];
          else discard;
        } else if (glitched) {
          col = corrupt(col, slice);
        }
        // Flowers are too small to ink: 253 in alpha tells the ink pass to leave them be.
        gl_FragColor = vec4(col, 253.0 / 255.0);
      }
    `,
  });
}

/**
 * Trees far off across the plain: flat painted shapes, light up and to the
 * left, set into the haze by distance. Some are evergreen; the rest turn
 * with the season.
 */
export function makeGroveMaterial(u: SceneUniforms, atlas: THREE.Texture) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...u,
      uAtlas: { value: atlas },
      uEvergreen: { value: ramp(SCENE_COLOURS.evergreen) },
    },
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute vec3 aBase;
      attribute vec4 aTree; // height, atlas tile, how far it turns with the season, width
      varying vec2 vUv;
      varying float vTurn;
      varying float vHaze;

      void main() {
        vec3 toEye = cameraPosition - aBase;
        vec3 right = normalize(vec3(toEye.z, 0.0, -toEye.x));
        vec2 c = position.xy;
        vec3 p = aBase + right * c.x * aTree.x * aTree.w + vec3(0.0, c.y * aTree.x, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        vUv = vec2((aTree.y + c.x + 0.5) / ${GROVE_ATLAS.tiles.toFixed(1)}, c.y);
        vTurn = aTree.z;
        vHaze = smoothstep(30.0, 220.0, distance(aBase, cameraPosition)) * 0.48;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uAtlas;
      uniform vec3 uEvergreen[4];
      uniform vec3 uGrove[4];
      varying vec2 vUv;
      varying float vTurn;
      varying float vHaze;
      ${RAMP_GLSL}
      ${DUSK_GLSL}

      void main() {
        vec4 tex = texture2D(uAtlas, vUv);
        vec2 texel = vUv * vec2(${GROVE_ATLAS.width.toFixed(1)}, ${GROVE_ATLAS.height.toFixed(1)});
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        if (tex.a * (1.0 + mip * 0.25) < 0.5) discard;
        float L = duskLight(0.16 + 0.8 * tex.r);
        vec3 col = mix(ramp(L, uEvergreen[0], uEvergreen[1], uEvergreen[2], uEvergreen[3]),
                       ramp(L, uGrove[0], uGrove[1], uGrove[2], uGrove[3]), smoothstep(0.3, 0.6, vTurn));
        gl_FragColor = vec4(mix(duskTone(col), haze(), vHaze), 1.0);
      }
    `,
  });
}

/** A far ridge: one flat colour, paler toward its foot where the haze lies in the valleys. */
export function makeRidgeMaterial(u: SceneUniforms, colour: string, mist: number) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...u,
      uColour: { value: rgb(colour) },
      uMist: { value: mist },
    },
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColour;
      uniform float uMist;
      varying vec3 vWorld;
      ${DUSK_GLSL}
      void main() {
        float m = (1.0 - smoothstep(-6.0, 16.0, vWorld.y)) * uMist;
        gl_FragColor = vec4(mix(duskTone(uColour), haze(), m), 1.0);
      }
    `,
  });
}

/* ─── Sky ──────────────────────────────────────────────────────── */

/**
 * Noon: a clear wash from deep blue overhead to a softer blue at the horizon.
 * At night, deep blue overhead down to a lighter blue along the hills, and
 * the stars out, and now and then one falling (shootingStars.ts). The clouds
 * are cards of their own.
 */
export function makeSkyMaterial(u: SceneUniforms) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...skyUniforms(),
      uBearing: { value: BEARING },
      uDusk: u.uDusk,
      uStars: { value: new THREE.Vector3(EVENING.stars.patch, EVENING.stars.share, EVENING.stars.light) },
      uFrom: { value: new THREE.Vector3() },
      uAlong: { value: new THREE.Vector3() },
      uSide: { value: new THREE.Vector3() },
      uFall: { value: new THREE.Vector4() },
    },
    side: THREE.BackSide,
    // Drawn after everything solid, at the very back, so it's painted only
    // where nothing stands in front of it.
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position.z = gl_Position.w;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uBearing;
      uniform float uDusk;
      uniform vec3 uStars; // patch, share, light
      uniform vec3 uFrom;  // where a falling star's line starts, the way it runs, and square off it
      uniform vec3 uAlong;
      uniform vec3 uSide;
      uniform vec4 uFall;  // how far along its head is, in degrees; how long its tail; how bright the tail, and the head
      varying vec3 vDir;
      ${NOISE_GLSL}
      ${SKY_GLSL}

      // The star in this patch of sky, if it holds one: set anywhere in the
      // patch but near its edge, its size and brightness its own. In degrees,
      // aa being about a pixel's worth.
      float star(vec2 p, float aa) {
        vec2 cell = floor(p / uStars.x);
        if (hash12(cell) > uStars.y) return 0.0;
        vec2 at = (cell + 0.2 + 0.6 * vec2(hash12(cell + 17.3), hash12(cell + 41.9))) * uStars.x;
        float big = hash12(cell + 73.1);
        float r = mix(0.025, 0.07, big * big);
        return mix(0.35, 1.0, big) * (1.0 - smoothstep(r - aa, r + aa, distance(p, at)));
      }

      void main() {
        vec3 d = normalize(vDir);
        float el = degrees(asin(clamp(d.y, -1.0, 1.0)));
        // Azimuth measured from the shot's own line, so the wash keeps its place in the frame.
        float az = mod(degrees(atan(d.x, -d.z)) - uBearing + 540.0, 360.0) - 180.0;
        vec3 col = skyAt(el);
        // The stars come out once the night has come on: fainter toward the
        // hills, where there's more air to see them through.
        float aa = fwidth(el);
        float stars = star(vec2(az, el), aa) * uStars.z * smoothstep(0.6, 1.0, uDusk) * smoothstep(1.0, 10.0, el);
        col = mix(col, vec3(0.92, 0.94, 1.0), stars);
        // A painted wash is never perfectly even.
        col *= 1.0 + (fbm2(vec2(az, el) * 0.05) - 0.5) * 0.05;
        // A star falling: straight, its tail thinning and dimming away behind a
        // small bright head. In degrees, aa being about a pixel's worth.
        if (uFall.z > 0.0) {
          float s = degrees(atan(dot(d, uAlong), dot(d, uFrom)));
          float off = degrees(asin(clamp(dot(d, uSide), -1.0, 1.0)));
          float k = (uFall.x - s) / uFall.y;
          float taper = clamp(1.0 - k, 0.0, 1.0);
          float wide = aa * (0.35 + 0.75 * taper);
          float line = (1.0 - smoothstep(wide, wide + aa, abs(off))) * smoothstep(0.0, aa, s) * smoothstep(0.0, aa, uFall.x - s);
          float r = length(vec2(s - uFall.x, off)) / (aa * 2.0);
          float light = max(line * taper * taper * uFall.z, exp(-r * r) * uFall.w);
          col = mix(col, vec3(0.94, 0.97, 1.0), clamp(light, 0.0, 1.0) * smoothstep(0.6, 1.0, uDusk));
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

/**
 * The clouds' layers: each card turned to face the eye and slowly turning on
 * itself, seen at 0.8 opacity as the CSS clouds' layers are. White toward the
 * cloud's top and grey-blue in its underside; each layer lit from above
 * whichever way it has turned, its billows bright at heart and greyer at the
 * seams. Laid over the sky without touching its alpha, which tells the
 * crown's clumps apart for the ink.
 *
 * And each cloud a hologram (`DIGITAL.cloud`), as the leaves the wind takes
 * are, but nearly solid and plain white: its own white and grey-blue, in
 * crawling scanlines, now and then flickering, and now and then torn in bands
 * that slip sideways with a magenta and a cyan copy, half as often as the
 * leaves are. All
 * of it measured on the screen and by the cloud, never by the card, so a
 * cloud's layers agree and it reads as one; and each layer mixed with the sky
 * behind it as it's drawn, so where the layers pile up solid the cloud is
 * still `solid` of itself and the rest sky.
 */
export function makeCloudMaterial(u: SceneUniforms, atlas: THREE.Texture) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...skyUniforms(),
      uTime: u.uTime,
      uDusk: u.uDusk,
      uGlitchOn: u.uGlitchOn,
      uBearing: { value: BEARING },
      uAtlas: { value: atlas },
      uCloud: { value: rgb(SCENE_COLOURS.cloud) },
      uCloudShade: { value: rgb(SCENE_COLOURS.cloudShade) },
      uDuskCloud: { value: rgb(EVENING.cloud) },
      uDuskCloudShade: { value: rgb(EVENING.cloudShade) },
      uSplit: { value: DIGITAL.split.map((c) => rgb(c)) },
      uEye: { value: EYE },
      uThin: { value: 0 },
      uDriftFrom: { value: DRIFT.from },
      uDriftDir: { value: DRIFT.dir },
      uDriftLength: { value: DRIFT.length },
      uDriftSpeed: { value: DRIFT.speed },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.CustomBlending,
    blendSrc: THREE.SrcAlphaFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.ZeroFactor,
    blendDstAlpha: THREE.OneFactor,
    vertexShader: /* glsl */ `
      attribute vec3 aCloud;
      attribute vec3 aOffset;
      attribute vec4 aPuff;    // size, angle, how fast it turns, atlas tile
      attribute float aHeight; // 0 at the cloud's base, 1 at its top
      uniform float uTime;
      uniform vec3 uEye;
      uniform vec3 uDriftFrom;
      uniform vec3 uDriftDir;
      uniform float uDriftLength;
      uniform float uDriftSpeed;
      varying vec2 vLocal;
      varying vec2 vTile;
      varying float vHeight;
      varying float vUp;
      varying vec3 vDir;
      varying float vSeed;

      void main() {
        // The cloud drifts with the wind along its band, rising as it goes, and comes round again out of sight
        // (driftedCentre in clouds.ts does the same, to find it on the screen).
        float along = dot(aCloud - uDriftFrom, uDriftDir);
        float moved = mod(along + uTime * uDriftSpeed, uDriftLength);
        vec4 mv = modelViewMatrix * vec4(aCloud + uDriftDir * (moved - along) + aOffset, 1.0);
        float turn = aPuff.y + uTime * aPuff.z;
        vec2 off = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * position.xy;
        mv.xy += off * aPuff.x;
        gl_Position = projectionMatrix * mv;
        // At the very back, as the sky is: clouds are far beyond any hill, so every hill and tree stands in front of
        // them, the far ridge included, though their cards stand nearer than it. A cloud rises from behind the land.
        gl_Position.z = gl_Position.w;
        vLocal = position.xy + 0.5;
        vTile = vec2(mod(aPuff.w, 2.0), floor(aPuff.w / 2.0));
        vHeight = aHeight;
        vUp = off.y;
        // The way the eye looks, in the world, to find the sky behind; and a random number for the whole cloud.
        vDir = (vec4(mv.xyz, 0.0) * viewMatrix).xyz;
        vSeed = fract(sin(dot(aCloud, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uAtlas;
      uniform float uTime;
      uniform float uDusk;
      uniform float uGlitchOn;
      uniform float uBearing;
      uniform float uThin;
      uniform vec3 uCloud;
      uniform vec3 uCloudShade;
      uniform vec3 uDuskCloud;
      uniform vec3 uDuskCloudShade;
      uniform vec3 uSplit[2];
      varying vec2 vLocal;
      varying vec2 vTile;
      varying float vHeight;
      varying float vUp;
      varying vec3 vDir;
      varying float vSeed;
      ${NOISE_GLSL}
      ${SKY_GLSL}

      // The cloud image at l, across the card and up it (0 to 1): r how light, g how much cloud; nothing off the card.
      vec4 puff(vec2 l) {
        return texture2D(uAtlas, (vTile + l) * 0.5) * step(0.0, min(l.x, l.y)) * step(max(l.x, l.y), 1.0);
      }

      void main() {
        // How a step of one pixel across the screen moves across the card, taken before anything branches.
        vec2 step1 = dFdx(vLocal);
        // The cloud's beats: on a few, bands of it slip sideways and its colours split. Bands and slips in pixels of
        // the screen, so every layer of it slips alike.
        float beat = floor(uTime * ${DIGITAL.hologram.beats.toFixed(1)});
        float glitch = uGlitchOn * step(1.0 - ${DIGITAL.cloud.glitch.toFixed(3)}, hash12(vec2(beat, vSeed * 97.0)));
        float band = floor(gl_FragCoord.y / 14.0);
        float slip = glitch * step(0.55, hash12(vec2(band * 3.1, beat + vSeed))) * (hash12(vec2(band, beat + vSeed * 13.0)) - 0.5) * 40.0;
        vec2 l = vLocal - step1 * slip;
        vec4 tex = puff(l);
        float light = smoothstep(0.0, 1.0, 0.14 + 0.55 * vHeight + 0.35 * vUp + (tex.r - 0.84) * 2.6);
        // By night the moon lights them as the sun does by day, only dimmer and bluer.
        vec3 col = mix(mix(uCloudShade, uDuskCloudShade, uDusk), mix(uCloud, uDuskCloud, uDusk), light);

        // The sky behind, as the sky paints it.
        vec3 d = normalize(vDir);
        float el = degrees(asin(clamp(d.y, -1.0, 1.0)));
        float az = mod(degrees(atan(d.x, -d.z)) - uBearing + 540.0, 360.0) - 180.0;
        vec3 sky = skyAt(el) * (1.0 + (fbm2(vec2(az, el) * 0.05) - 0.5) * 0.05);

        // The hologram, plain white: its own white and grey-blue, its light and shade kept, no colours through it;
        // in faint scanlines crawling up it; and now and then, for a beat, dimmed.
        vec3 holo = col;
        float crawl = uTime * 36.0 * uGlitchOn;
        holo *= 0.97 + 0.03 * step(0.5, fract((gl_FragCoord.y - crawl) / 3.0));
        float flick = hash12(vec2(beat * 1.7, vSeed));
        float flicker = mix(1.0, flick < ${DIGITAL.cloud.flicker.toFixed(3)} ? 0.75 : 1.0, uGlitchOn);
        float cover = tex.g;
        // Where it has slipped, a magenta copy one side of it and a cyan the other.
        if (glitch > 0.0) {
          float k = 6.0;
          float left = puff(l - step1 * k).g;
          float right = puff(l + step1 * k).g;
          holo = mix(holo, uSplit[0], clamp(left - tex.g, 0.0, 1.0));
          holo = mix(holo, uSplit[1], clamp(right - tex.g, 0.0, 1.0));
          cover = max(cover, max(left, right));
        }
        // As solid as a hologram can be, and the sky through the rest.
        vec3 drawn = mix(sky, holo, ${DIGITAL.cloud.solid.toFixed(2)} * flicker);
        // A clear sky by night: they're gone by the time the stars come out. And beside a pane, thinned away (uThin),
        // as the night thins them.
        gl_FragColor = vec4(drawn, cover * 0.8 * (1.0 - smoothstep(0.0, 0.6, uDusk)) * (1.0 - uThin));
      }
    `,
  });
}

/* ─── Wind streaks ─────────────────────────────────────────────── */

/**
 * The wind made visible, as in the sketch: a pale line that draws itself
 * along the gust's path and lifts off again behind. Its head and tail run
 * 0–1 along the path; it swells through the middle and thins to nothing at
 * each end, like a brush stroke. Width is in screen pixels.
 */
export function makeStreakMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uHead: { value: 0 },
      uTail: { value: 0 },
      uOpacity: { value: 0 },
      uWidth: { value: 2.6 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uColour: { value: rgb(SCENE_COLOURS.streak) },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.CustomBlending,
    blendSrc: THREE.SrcAlphaFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.ZeroFactor,
    blendDstAlpha: THREE.OneFactor,
    vertexShader: /* glsl */ `
      attribute vec3 aNext;
      attribute float aSide;
      attribute float aU;
      uniform float uHead;
      uniform float uTail;
      uniform float uWidth;
      uniform vec2 uRes;
      varying float vU;
      varying float vSide;

      void main() {
        vec4 c0 = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vec4 c1 = projectionMatrix * modelViewMatrix * vec4(aNext, 1.0);
        vec2 s0 = c0.xy / c0.w * uRes;
        vec2 s1 = c1.xy / c1.w * uRes;
        vec2 t = normalize(s1 - s0 + vec2(1e-5, 0.0));
        float k = clamp((aU - uTail) / max(uHead - uTail, 1e-4), 0.0, 1.0);
        float w = uWidth * pow(sin(3.14159 * k), 0.6) * (0.55 + 0.45 * k);
        c0.xy += vec2(-t.y, t.x) * aSide * w / uRes * c0.w;
        gl_Position = c0;
        vU = aU;
        vSide = aSide;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uHead;
      uniform float uTail;
      uniform float uOpacity;
      uniform vec3 uColour;
      varying float vU;
      varying float vSide;

      void main() {
        if (vU > uHead || vU < uTail) discard;
        float edge = 1.0 - smoothstep(0.35, 1.0, abs(vSide));
        gl_FragColor = vec4(uColour, uOpacity * edge);
      }
    `,
  });
}

/* ─── Ink and paper ────────────────────────────────────────────── */

/** For the full-screen passes: one triangle that covers the screen. */
const SCREEN_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/**
 * The finishing pass: outlines inked over the painted scene, then the paper.
 *
 * A line is drawn wherever a form stands proud of what's behind it — read
 * off the depth buffer by comparing each pixel's nearness with its
 * neighbours'. Comparing in 1/depth means flat ground at a glancing angle
 * stays clean, and only the nearer side of an edge is inked, so lines hug
 * the form they belong to. Silhouettes against the sky come out bold,
 * edges within the crown fine, and lines fade with distance. The ink picks
 * up a little of the colour it's drawn over, and wavers a touch off the true
 * edge, as a hand would.
 */
export function makeInkMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      tColor: { value: null },
      tDepth: { value: null },
      uRes: { value: new THREE.Vector2(1, 1) },
      uDpr: { value: 1 },
      uNear: { value: 0.5 },
      uFar: { value: 1500 },
      uWeight: { value: 1 },
      uThreshold: { value: new THREE.Vector2(0.01, 0.05) },
      uFade: { value: new THREE.Vector2(70, 260) },
      uInk: { value: rgb(SCENE_COLOURS.ink) },
      uClumpLine: { value: 0.24 },
      uClumpShadow: { value: 0.09 },
      uClumpReach: { value: 3.5 },
    },
    depthTest: false,
    depthWrite: false,
    vertexShader: SCREEN_VERTEX,
    fragmentShader: /* glsl */ `
      #include <packing>
      uniform sampler2D tColor;
      uniform sampler2D tDepth;
      uniform vec2 uRes;
      uniform float uDpr;
      uniform float uNear;
      uniform float uFar;
      uniform float uWeight;
      uniform vec2 uThreshold;
      uniform vec2 uFade;
      uniform vec3 uInk;
      uniform float uClumpLine;
      uniform float uClumpShadow;
      uniform float uClumpReach;
      varying vec2 vUv;
      ${NOISE_GLSL}

      float depthAt(vec2 uv) {
        return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar);
      }

      // What a pixel shows, from its alpha: an even number for a clump of the
      // crown, 253 for flowers, which go uninked, and 255 for anything else.
      float clumpAt(vec2 uv) {
        return floor(texture2D(tColor, uv).a * 255.0 + 0.5);
      }
      bool isLeaf(float id) {
        return id < 252.5 && mod(id, 2.0) < 0.5;
      }

      // How far the centre stands proud of the pair either side of it.
      float proud(vec2 uv, vec2 o, float iz, float z) {
        return (iz - 0.5 * (1.0 / depthAt(uv + o) + 1.0 / depthAt(uv - o))) * z;
      }

      // Paper: a fine tooth, and long faint fibres.
      vec3 paper(vec3 col, vec2 css) {
        float tooth = hash12(floor(css));
        float fibre = noise2(css * vec2(0.012, 0.09));
        return col * (1.0 - 0.028 * (tooth - 0.5) - 0.02 * (fibre - 0.5));
      }

      void main() {
        vec3 col = texture2D(tColor, vUv).rgb;
        vec2 css = gl_FragCoord.xy / uDpr;
        vec2 wob = (vec2(noise2(css * 0.045), noise2(css * 0.045 + 19.7)) - 0.5) * 1.6 * uDpr / uRes;
        vec2 uv = vUv + wob;
        vec2 px = uWeight * uDpr / uRes;
        float z = depthAt(uv);
        // Open sky stands proud of nothing and holds no leaves: there's no ink
        // to find there, only paper — and it's nearly half the frame.
        if (z > 0.9 * uFar) {
          gl_FragColor = vec4(paper(col, css), 1.0);
          return;
        }
        float iz = 1.0 / z;
        float edge = max(
          max(proud(uv, vec2(px.x, 0.0), iz, z), proud(uv, vec2(0.0, px.y), iz, z)),
          max(proud(uv, px * 0.7071, iz, z), proud(uv, vec2(px.x, -px.y) * 0.7071, iz, z)));

        float fade = 1.0 - 0.9 * smoothstep(uFade.x, uFade.y, z);
        vec3 ink = mix(uInk, col * 0.4, 0.5);

        // Inside the crown: where a clump overlaps one behind it, a faint line
        // along its edge, and the slightest shadow it lays on that one — most
        // below it, as the light comes from above.
        float me = clumpAt(uv);
        if (isLeaf(me)) {
          vec2 reach = uClumpReach * uDpr / uRes;
          float overlap = 0.0;
          float shadow = 0.0;
          for (int i = 0; i < 8; i++) {
            float a = float(i) * 0.7853982;
            vec2 dir = vec2(cos(a), sin(a));
            vec2 near = uv + dir * px;
            float other = clumpAt(near);
            if (isLeaf(other) && abs(other - me) > 0.5 && depthAt(near) > z + 0.3) overlap = 1.0;
            vec2 far = uv + dir * reach;
            other = clumpAt(far);
            if (isLeaf(other) && abs(other - me) > 0.5 && depthAt(far) < z - 0.3) shadow += 0.08 + 0.3 * max(dir.y, 0.0);
          }
          col *= 1.0 - uClumpShadow * smoothstep(0.0, 0.6, shadow) * fade;
          col = mix(col, ink, uClumpLine * overlap * fade);
        }

        // Every form against what's behind it: the strong line.
        float line = smoothstep(uThreshold.x, uThreshold.y, edge);
        float weight = mix(0.55, 0.92, smoothstep(0.06, 0.3, edge)) * fade;
        if (abs(me - 253.0) < 0.5) weight = 0.0;
        col = mix(col, ink, line * weight);

        gl_FragColor = vec4(paper(col, css), 1.0);
      }
    `,
  });
}

/**
 * The last pass, the screen. FXAA first, which smooths the inked lines and the leaves' edges as multisampling would,
 * at a fraction of its memory (the paper's grain is too faint for it to touch). Then, of what makes the scene a
 * digital escape (`DIGITAL` in mapleConfig.ts), what's the screen's: a fringe of colour toward the frame's edges. The
 * glitches are the leaves' and the grass's own.
 */
export function makeScreenMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      tDiffuse: { value: null },
      resolution: { value: new THREE.Vector2(1, 1) },
      uDpr: { value: 1 },
      uFringe: { value: DIGITAL.fringe },
    },
    depthTest: false,
    depthWrite: false,
    vertexShader: SCREEN_VERTEX,
    // FXAA's own functions, and this main in place of its own.
    fragmentShader: FXAAShader.fragmentShader.replace(/void main\(\)[\s\S]*$/, '') + /* glsl */ `
      uniform float uDpr;
      // Colour fringe at the corners, in CSS px.
      uniform float uFringe;

      void main() {
        vec4 c = ApplyFXAA(tDiffuse, resolution.xy, vUv);
        // The fringe: red and blue drawn a little apart, out toward the frame's edges.
        vec2 fromMiddle = vUv - 0.5;
        float fringe = uFringe * 2.0 * dot(fromMiddle, fromMiddle);
        if (fringe > 0.2) {
          vec2 off = normalize(fromMiddle) * fringe * uDpr * resolution.xy;
          float k = smoothstep(0.2, 0.8, fringe);
          c.r = mix(c.r, texture2D(tDiffuse, vUv + off).r, k);
          c.b = mix(c.b, texture2D(tDiffuse, vUv - off).b, k);
        }
        gl_FragColor = vec4(c.rgb, 1.0);
      }
    `,
  });
}
