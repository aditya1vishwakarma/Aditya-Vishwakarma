/**
 * The river, as it was when the lake took its place: it ran across the plain in front of the far woods, from behind
 * the knoll on the left to behind the far hill on the right, flowing to the right, a mirror of the woods and the sky
 * with the sun glinting on it. Kept for reference only: nothing imports this file, and it's excluded from the build.
 * See README.md for where each part lived and how to bring it back.
 */

/* From components/Maple/mapleConfig.ts — its colours were SCENE_COLOURS.water '#2C5866' and EVENING.water '#0E1828'. */

/* ─── The river ──────────────────────────────────────────────── */

/**
 * The river, as it looks from this low across it: mostly a mirror, of the far woods standing behind it and of the
 * sky above them, broken by ripples into streaks that the current carries off to the right. Where the eye looks a
 * little more down into it, its own colour shows through (`SCENE_COLOURS.water`).
 */
export const WATER = {
  /** How fast the current carries the ripples along, left to right, in metres a second. */
  flow: 1.1,
  /**
   * How steep the ripples, as a fraction of how steep they'd stand: more makes the mirror more broken, so more of
   * the sky shows between the woods' reflections. The surface is calmer in long slicks, and roughens in a gust.
   */
  rough: 0.2,
  gustRough: 0.8,
  /** How high the far bank stands above the water, in metres: its lip is mirrored in a dark band along its edge. */
  bank: 0.25,
  /**
   * Glints of the sun on the ripples, now and then, by day: the water taken in patches `patch` metres along by half
   * its width across, each with this chance of a glint every `every` seconds — three times as likely in a gust — and
   * each glint gone again in about `flash` seconds. The patches drift with the current.
   */
  glints: { patch: 0.7, chance: 0.05, every: 1.8, flash: 0.3 },
  glint: '#FFFBEE',
};


/* From components/Maple/scenery.ts */

/* ─── The river ────────────────────────────────────────────────── */

/**
 * The river's course, as points out from the eye: across the view in front
 * of the far woods, well clear of both hills, in one long easy S — out by the
 * woods on the left, swung nearer behind the tree, so it passes under the
 * crown, and out again in the middle — and away behind the far hill on the
 * right.
 */
export const RIVER_COURSE = [
  [-52, 158],
  [-40, 150],
  [-28, 134],
  [-15, 96],
  [-3, 108],
  [8, 150],
  [20, 140],
  [32, 122],
  [44, 128],
].map(([deg, distance]) => fromEye(deg, distance));

/** Half its width, in metres, at its two ends. */
export const RIVER_WIDTH = [8, 8] as const;

/**
 * The course smoothed out into short straight runs; the box it lies in, and
 * the ring about the eye — between the nearest and farthest it comes — so the
 * ground needn't look for it anywhere else; and the highest the plain comes
 * along it: water paints no higher, so never up the slope of a hill.
 */
export const RIVER = (() => {
  const points = new THREE.SplineCurve(RIVER_COURSE).getSpacedPoints(27);
  const margin = RIVER_WIDTH[0] + 2;
  const box = new THREE.Box2().setFromPoints(points).expandByScalar(margin);
  const away = points.map((q) => Math.hypot(q.x - EYE.x, q.y - EYE.z));
  const ring = new THREE.Vector4(EYE.x, EYE.z, Math.min(...away) - margin, Math.max(...away) + margin);
  const level = Math.max(...points.map((q) => groundHeight(q.x, q.y)));
  // How long it runs, end to end, in metres: the points are evenly spaced, so a share of the way along is a distance.
  const length = points.slice(1).reduce((sum, q, i) => sum + q.distanceTo(points[i]), 0);
  return { points, box: new THREE.Vector4(box.min.x, box.min.y, box.max.x, box.max.y), ring, level, length };
})();

/** Whether ground at (x, z) is in the river or on its banks: for keeping grass and trees out of the water. */
export const inRiver = (x: number, z: number, margin = 1) => {
  const { points } = RIVER;
  let best = Infinity;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const abx = points[i + 1].x - a.x;
    const abz = points[i + 1].y - a.y;
    const t = THREE.MathUtils.clamp(((x - a.x) * abx + (z - a.y) * abz) / (abx * abx + abz * abz), 0, 1);
    best = Math.min(best, Math.hypot(x - a.x - abx * t, z - a.y - abz * t));
  }
  return best < RIVER_WIDTH[0] + margin;
};

/* ─── What the river mirrors ───────────────────────────────────── */

/**
 * The land behind the river, as the water sees it, bearing by bearing from the eye: `span` degrees either side of
 * the shot's line, in `bins` steps. A strip of texture the river reads its reflection from:
 *
 *   r  how high the woods' crowns stand, as a height in the world, (y + 8) / 24
 *   g  how far off they are from the eye, (metres - 100) / 400
 *   b  how high the ridges beyond stand, in degrees up from the river's middle, / 8
 *   a  how far the trees there turn with the season, as the grove's do
 *
 * Only what stands beyond the river: the far woods and the copse. The far hill's grove stands in front of it.
 */
export const WOODS_LINE = { bins: 512, span: 64 };

export function buildWoodsLine(grove: THREE.InstancedBufferGeometry): THREE.DataTexture {
  const { bins, span } = WOODS_LINE;
  const top = new Float32Array(bins).fill(-8);
  const far = new Float32Array(bins).fill(300);
  const turn = new Float32Array(bins);
  const right = new THREE.Vector2(-LOOK.z, LOOK.x);
  const look = new THREE.Vector2(LOOK.x, LOOK.z);
  const binOf = (deg: number) => ((deg + span) / (2 * span)) * bins;

  // Each tree's crown, a rounded dome over half its height, about four tenths of its card's width either side.
  const base = grove.getAttribute('aBase');
  const tree = grove.getAttribute('aTree');
  for (let i = 0; i < base.count; i++) {
    const rel = new THREE.Vector2(base.getX(i) - EYE.x, base.getZ(i) - EYE.z);
    const distance = rel.length();
    if (distance < 150) continue;
    const height = tree.getX(i);
    const half = 0.4 * height * tree.getW(i);
    const deg = THREE.MathUtils.radToDeg(Math.atan2(rel.dot(right), rel.dot(look)));
    const reach = THREE.MathUtils.radToDeg(Math.atan(half / distance));
    for (let b = Math.max(0, Math.floor(binOf(deg - reach))); b <= Math.min(bins - 1, Math.ceil(binOf(deg + reach))); b++) {
      const at = ((b + 0.5) / bins) * 2 * span - span;
      const x = Math.tan(THREE.MathUtils.degToRad(at - deg)) * distance / half;
      if (Math.abs(x) >= 1) continue;
      const y = base.getY(i) + height * (0.5 + 0.38 * Math.sqrt(1 - x * x));
      if (y > top[b]) {
        top[b] = y;
        far[b] = distance;
        turn[b] = tree.getZ(i);
      }
    }
  }

  // The ridges, seen from the river's middle, about 130 m out: the higher of the two along each bearing.
  const ridgeAt = (radius: number, from: THREE.Vector2, dir: THREE.Vector2) => {
    // Where the line out from the eye meets the ridge's ring.
    const ox = from.x - RING_CENTRE.x;
    const oz = from.y - RING_CENTRE.z;
    const b = ox * dir.x + oz * dir.y;
    const t = -b + Math.sqrt(Math.max(0, b * b - (ox * ox + oz * oz - radius * radius)));
    const x = from.x + dir.x * t;
    const z = from.y + dir.y * t;
    return { a: Math.atan2(x - RING_CENTRE.x, -(z - RING_CENTRE.z)), t };
  };
  const data = new Uint8Array(bins * 4);
  const byte = (v: number) => Math.round(THREE.MathUtils.clamp(v, 0, 1) * 255);
  for (let b = 0; b < bins; b++) {
    const at = THREE.MathUtils.degToRad(((b + 0.5) / bins) * 2 * span - span);
    const dir = look.clone().multiplyScalar(Math.cos(at)).addScaledVector(right, Math.sin(at));
    const eye = new THREE.Vector2(EYE.x, EYE.z);
    const water = eye.clone().addScaledVector(dir, 130);
    const level = groundHeight(water.x, water.y);
    let ridge = 0;
    for (const [radius, height] of [[NEAR_RIDGE, nearRidgeHeight], [FAR_RIDGE, farRidgeHeight]] as const) {
      const { a, t } = ridgeAt(radius, eye, dir);
      ridge = Math.max(ridge, THREE.MathUtils.radToDeg(Math.atan2(height(a) - level, t - 130)));
    }
    data.set([byte((top[b] + 8) / 24), byte((far[b] - 100) / 400), byte(ridge / 8), byte(turn[b])], b * 4);
  }

  const texture = new THREE.DataTexture(data, bins, 1, THREE.RGBAFormat, THREE.UnsignedByteType);
  texture.colorSpace = THREE.NoColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}

/* From components/Maple/materials.ts */

/**
 * The river, as the ground paints it: how far a point lies from the water's
 * middle, and how far along the course, from one end (0) to the other (1).
 */
const RIVER_GLSL = /* glsl */ `
  #define RIVER_POINTS ${RIVER.points.length}
  uniform vec2 uRiver[RIVER_POINTS];
  uniform vec4 uRiverBox;
  uniform vec4 uRiverRing;
  uniform vec2 uRiverWidth;
  uniform float uRiverLevel;

  // And in off, the way from the middle out to p, which tells the near bank from the far one; in dir, the way
  // the river runs there, downstream.
  vec2 riverAt(vec2 p, out vec2 off, out vec2 dir) {
    float best = 1e9;
    float along = 0.0;
    for (int i = 0; i < RIVER_POINTS - 1; i++) {
      vec2 a = uRiver[i];
      vec2 ab = uRiver[i + 1] - a;
      float t = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
      vec2 o = p - a - ab * t;
      float d = length(o);
      if (d < best) {
        best = d;
        off = o;
        dir = ab;
        along = (float(i) + t) / float(RIVER_POINTS - 1);
      }
    }
    dir = normalize(dir);
    return vec2(best, along);
  }
`;

/**
 * The sky's colour `el` degrees up from the horizon. By day, a wash from the soft blue along the hills to deep
 * blue overhead, blue soon after the horizon so the middle of the frame isn't a white haze; by night, the night's
 * colours, each easing into the next as the sky rises. The sky is painted with it, and the river mirrors it.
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

/**
 * The grass. Painted in soft patches; the tree's shadow pooled beneath it,
 * spotted with sun; and in a gust, brighter bands running through it as the
 * blades bend and catch the light.
 */
export function makeGroundMaterial(u: SceneUniforms, shadowCentre: THREE.Vector3, shadowReach: number, woods: THREE.Texture) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...u,
      uRiver: { value: RIVER.points },
      uRiverBox: { value: RIVER.box },
      uRiverRing: { value: RIVER.ring },
      uRiverWidth: { value: new THREE.Vector2(...RIVER_WIDTH) },
      uRiverLevel: { value: RIVER.level },
      uRiverLength: { value: RIVER.length },
      uWater: { value: rgb(SCENE_COLOURS.water) },
      uDuskWater: { value: rgb(EVENING.water) },
      uWaterMotion: { value: new THREE.Vector4(WATER.flow, WATER.rough, WATER.gustRough, WATER.bank) },
      uGlints: { value: new THREE.Vector4(WATER.glints.patch, WATER.glints.chance, WATER.glints.every, WATER.glints.flash) },
      uGlint: { value: rgb(WATER.glint) },
      tWoods: { value: woods },
      uWoodsSpan: { value: WOODS_LINE.span },
      uEye: { value: new THREE.Vector2(EYE.x, EYE.z) },
      uEvergreen: { value: ramp(SCENE_COLOURS.evergreen) },
      uRidgeNear: { value: rgb(SCENE_COLOURS.ridgeNear) },
      ...skyUniforms(),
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
      uniform vec3 uRidgeNear;
      // The river's own colour, by day and by night.
      uniform vec3 uWater;
      uniform vec3 uDuskWater;
      uniform float uRiverLength;
      // How fast it flows, how rough its surface, how much rougher in a gust, and how high its far bank.
      uniform vec4 uWaterMotion;
      // The sun's glints: patch length, chance, every, flash (WATER.glints); and their colour.
      uniform vec4 uGlints;
      uniform vec3 uGlint;
      // The land behind the river, bearing by bearing (WOODS_LINE), and the eye it's measured from.
      uniform sampler2D tWoods;
      uniform float uWoodsSpan;
      uniform vec2 uEye;
      // The shot's own line, level: the way the near blades run.
      uniform vec2 uLook;
      varying vec3 vWorld;
      varying vec3 vNormal;
      ${NOISE_GLSL}
      ${GUST_GLSL}
      ${LOBES_GLSL}
      ${CAST_GLSL}
      ${RIVER_GLSL}
      ${RAMP_GLSL}
      ${DUSK_GLSL}
      ${SKY_GLSL}

      // The water's surface, s metres along the river and a across it: low swells and shorter ripples, drawn out
      // along the current, so from here they lie in streaks, and carried off downstream at different speeds, so the
      // pattern changes as it goes. The shorter only where a pixel can hold them (fine).
      float ripples(float s, float a, float fine) {
        float t = uTime * uWaterMotion.x;
        return 0.6 * noise2(vec2((s - t) * 0.16, a * 0.3))
             + 0.4 * fine * noise2(vec2((s - t * 1.35) * 0.45 + 11.0, a * 0.55 + 3.0));
      }

      // What the river shows here. From this low, water is mostly a mirror: each ripple tilts it a little, so it
      // catches now the far woods, now the sky over them, and close under the far bank, the bank itself. Its own
      // colour shows through where a ripple turns toward the eye. off and dir are from riverAt; dx and dy, how a
      // pixel's step moves across the ground. Also, in glint, the sun caught on a ripple.
      vec3 riverColour(vec2 off, vec2 dir, float along, float across, vec3 land, vec2 dx, vec2 dy, out float glint) {
        vec2 p = vWorld.xz;
        vec3 V = normalize(cameraPosition - vWorld);
        // Across, toward the far bank; and where p lies across it, far bank positive.
        float side = dot(off, p - cameraPosition.xz) > 0.0 ? 1.0 : -1.0;
        vec2 toFar = side * normalize(off + vec2(1e-6, 0.0));
        float a = side * length(off);
        float s = along * uRiverLength;
        float flow = s - uTime * uWaterMotion.x;

        // The surface's slope. Calmer in long slicks the current draws out, rougher in a gust.
        float acrossPx = max(abs(dot(dx, toFar)), abs(dot(dy, toFar)));
        float fine = 1.0 - smoothstep(0.35, 0.8, acrossPx);
        float h0 = ripples(s, a, fine);
        float hs = (ripples(s + 0.1, a, fine) - h0) / 0.1;
        float ha = (ripples(s, a + 0.4, fine) - h0) / 0.4;
        float slick = smoothstep(0.25, 0.75, noise2(vec2(flow * 0.035, a * 0.12 + 7.0)));
        float rough = uWaterMotion.y * mix(0.4, 1.0, slick) * (1.0 + uWaterMotion.z * uGust);
        vec2 slope = (hs * dir + ha * toFar) * rough;
        vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));

        // Where the reflection runs, and how high: the woods' crowns, the ridges beyond them and the far bank's lip
        // are each mirrored where it runs lower than they stand, seen from here. Ripples too small for a pixel to
        // hold blur the mirror, by some degrees either way (blur): the rougher and the farther, the more.
        vec3 R = reflect(-V, N);
        float el = degrees(asin(clamp(R.y, -1.0, 1.0)));
        vec2 w = p + normalize(R.xz) * 50.0 - uEye;
        float bearing = degrees(atan(dot(w, vec2(-uLook.y, uLook.x)), dot(w, uLook)));
        vec4 line = texture2D(tWoods, vec2(bearing / (2.0 * uWoodsSpan) + 0.5, 0.5));
        float woods = degrees(atan(line.r * 24.0 - 8.0 - vWorld.y, max(100.0 + line.g * 400.0 - length(p - uEye), 4.0)));
        float ridge = line.b * 8.0;
        float lip = degrees(atan(uWaterMotion.w, max(across - a, 0.05)));
        float blur = 0.8 + rough * (8.0 + 14.0 * (1.0 - fine));
        // The woods as they look from here, a little darker in the water, and a touch more of the air between.
        vec3 trees = mix(ramp(0.6, uEvergreen[0], uEvergreen[1], uEvergreen[2], uEvergreen[3]),
                         ramp(0.6, uGrove[0], uGrove[1], uGrove[2], uGrove[3]), smoothstep(0.3, 0.6, line.a));
        trees = mix(duskTone(trees), haze(), 0.12) * 0.88;
        vec3 seen = skyAt(max(el, 0.0));
        seen = mix(seen, mix(duskTone(uRidgeNear), haze(), 0.45), 1.0 - smoothstep(ridge - blur, ridge + blur, el));
        seen = mix(seen, trees, 1.0 - smoothstep(woods - blur, woods + blur, el));
        seen = mix(seen, land * 0.6, 1.0 - smoothstep(lip - blur, lip + blur, el));
        // How much it mirrors, by how glancing the eye's line is to the ripple (Schlick's Fresnel).
        float F = 0.02 + 0.98 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 5.0);
        vec3 col = mix(mix(uWater, uDuskWater, uDusk), seen, F);

        // Now and then the sun catches a ripple and flashes back: a point of light, there and gone in a moment,
        // carried along with the water. In patches along the river and across it, each with its chance of a
        // glint every so often; fewer in the slicks, more in a gust, none by night.
        glint = 0.0;
        vec2 g = vec2(flow / uGlints.x, (a + across) / across);
        vec2 cell = floor(g);
        float tt = uTime / uGlints.z + hash12(cell + 0.37) * 7.0;
        float slot = floor(tt);
        float chance = uGlints.y * (1.0 + 2.0 * uGust) * mix(0.5, 1.0, slick) * (1.0 - uDusk);
        if (hash12(cell + slot * 1.7 + 0.11) < chance) {
          float at = 0.15 + 0.7 * hash12(cell + slot * 3.1 + 0.53);
          float flash = 1.0 - smoothstep(0.0, 0.5 * uGlints.w / uGlints.z, abs(fract(tt) - at));
          vec2 centre = cell + 0.25 + 0.5 * vec2(hash12(cell + slot * 5.3 + 0.29), hash12(cell + slot * 2.9 + 0.71));
          // How far from it, in pixels: a pixel's step moves g by gx across and gy up the screen.
          vec2 gx = vec2(dot(dx, dir) / uGlints.x, dot(dx, toFar) / across);
          vec2 gy = vec2(dot(dy, dir) / uGlints.x, dot(dy, toFar) / across);
          vec2 d = g - centre;
          vec2 q = vec2(gy.y * d.x - gy.x * d.y, gx.x * d.y - gx.y * d.x) / (gx.x * gy.y - gy.x * gx.y);
          float r2 = dot(q, q);
          // A bright point, a soft bloom about it, and a short glare drawn out sideways, as on water.
          float glare = exp(-q.y * q.y * 1.6 - abs(q.x) * 0.32) + 0.6 * exp(-q.x * q.x * 1.6 - abs(q.y) * 0.7);
          glint = flash * mix(0.65, 1.0, hash12(cell + slot * 7.7)) * (exp(-r2 * 0.22) + 0.3 * exp(-r2 * 0.035) + 0.3 * glare);
        }
        return col;
      }

      void main() {
        // How a step of one pixel moves across the ground, for the river's ripples and glints.
        vec2 dx = dFdx(vWorld.xz);
        vec2 dy = dFdy(vWorld.xz);
        float shade = groundShade(vWorld.xz);
        float foot = smoothstep(0.4, 1.8, length(vWorld.xz));
        float wave = gustWave(vWorld.xz);

        float L = grassLight(vNormal, shade) * mix(0.72, 1.0, foot);
        vec3 toEye = cameraPosition - vWorld;
        float dist = length(toEye);
        float mottle = fbm2(vWorld.xz * 0.09);
        // How steeply the eye looks down into the grass: 1 near by, where it sees down between the blades, 0 far
        // off, where it sees only across their tops.
        float into = smoothstep(0.04, 0.3, dot(toEye / dist, normalize(vNormal)));
        L = duskLight(L + (mottle - 0.5) * 0.09 + wave * 0.12);

        vec3 col = ramp(L, uGrass[0], uGrass[1], uGrass[2], uGrass[3]);
        col = mix(col, uGrassPatch, smoothstep(0.55, 0.8, mottle) * 0.3 * (1.0 - shade));
        // Near by, the blades themselves: short upright dabs a shade lighter or darker, laid over the painted colour
        // rather than moving it along its ramp, and gone before they'd be too fine to draw.
        vec2 bp = vec2(dot(vWorld.xz, vec2(-uLook.y, uLook.x)) * 16.0, dot(vWorld.xz, uLook) * 2.5);
        float blades = noise2(bp) * 0.6 + noise2(bp * 2.3 + 5.3) * 0.4;
        float fine = 1.0 - smoothstep(0.12, 0.5, max(fwidth(bp.x), fwidth(bp.y)));
        col *= 1.0 + (blades - 0.5) * 0.11 * fine * into;
        // Seen across, a field shows the sheen along its blades: paler and a little less green the farther it runs,
        // where near by it's deep among them. Less of it under the moon.
        vec3 sheen = mix(col, vec3(dot(col, vec3(0.3, 0.55, 0.15))), 0.3) * 1.12;
        col = mix(col, sheen, (1.0 - into) * (1.0 - shade) * 0.42 * (1.0 - 0.5 * uDusk));
        col = duskTone(col);

        // The river: water where it runs, flowing, and a darker line of bank either side — only on the level plain,
        // never up a slope.
        float glint = 0.0;
        float away = distance(vWorld.xz, uRiverRing.xy);
        if (away > uRiverRing.z && away < uRiverRing.w &&
            all(greaterThan(vWorld.xz, uRiverBox.xy)) && all(lessThan(vWorld.xz, uRiverBox.zw))) {
          vec2 off;
          vec2 dir;
          vec2 r = riverAt(vWorld.xz, off, dir);
          float across = mix(uRiverWidth.y, uRiverWidth.x, r.y);
          float level = 1.0 - smoothstep(uRiverLevel + 0.3, uRiverLevel + 0.7, vWorld.y);
          float edge = max(fwidth(r.x), 0.05);
          float bank = (1.0 - smoothstep(0.0, max(0.6, edge * 1.5), abs(r.x - across - 0.35))) * level;
          vec3 land = col;
          col = mix(col, col * 0.72, bank * 0.7);
          float water = (1.0 - smoothstep(across - edge, across + edge, r.x)) * level;
          if (water > 0.0) {
            col = mix(col, riverColour(off, dir, r.y, across, land, dx, dy, glint), water);
            glint *= water;
          }
        }
        col = mix(col, haze(), smoothstep(30.0, 220.0, dist) * 0.62);
        // The sun's glints, through the haze undimmed.
        col = mix(col, uGlint, clamp(glint, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

