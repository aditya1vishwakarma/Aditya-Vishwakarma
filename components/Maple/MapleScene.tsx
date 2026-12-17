import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { advance, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { EVENING, PACE, PALETTES, SCENE_COLOURS, SHOT, TREE, type Season } from './mapleConfig';
import {
  createUniforms,
  makeCloudMaterial,
  makeCoreMaterial,
  makeDaisyMaterial,
  makeGroundMaterial,
  makeGroveMaterial,
  makeLeafMaterial,
  makeRidgeMaterial,
  makeSkyMaterial,
  makeTuftMaterial,
  makeWoodMaterial,
  rgb,
  type SceneUniforms,
} from './materials';
import { CLOUD_BOXES, buildClouds, driftedCentre, makePuffAtlas, skyPoint } from './clouds';
import { buildTufts, makeTuftAtlas } from './grass';
import { makeLeafAtlas } from './leafAtlas';
import { buildDaisies, buildGrove, buildWoodsLine, groveTops, makeDaisyAtlas, makeGroveAtlas } from './scenery';
import { FAR_RIDGE, NEAR_RIDGE, buildGround, buildRidge, farRidgeHeight, groundHeight, nearRidgeHeight } from './terrain';
import { EYE, FAN, LOOK, TARGET } from './shot';
import { buildMaple, type MapleModel } from './tree';
import { ShootingStars } from './shootingStars';
import { Gusts, sway } from './wind';
import Flights from './Flights';
import InkPass from './InkPass';
import { landing } from './materials';

/**
 * A maple on a knoll at noon — or, in dark mode, in the evening — idling in
 * the wind, drawn rather than rendered. The tree sways; every so often a gust
 * runs through it, lifts a leaf or two away along a line of wind, and lets
 * them fall to the grass.
 *
 * Expects a Canvas with `flat` (the scene paints its own colours) that it
 * can take over the drawing of — ideally with `frameloop="never"`, so the
 * scene draws its own frames at its own pace.
 */

export interface MapleHandle {
  /** Bring on a gust now. */
  gust: () => void;
  /** The grass and the flowers glitch now, as when a leaf comes down (DIGITAL.glitch). */
  glitch: () => void;
  /** Seconds until the next gust; 0 while one is blowing. */
  nextGust: () => number;
  /** Where the eye is, what it's turned on (while the camera is free) and how wide it sees, for framing a shot by hand. */
  view: () => { position: THREE.Vector3; target: THREE.Vector3 | null; fov: number };
  /** Sets a star falling now, by night, if there's a clear path: where it runs on the screen, each end in -1 to 1. */
  shootingStar: () => { from: readonly [number, number]; to: readonly [number, number] } | null;
  /** Frames drawn so far. */
  frames: () => number;
  /** Whether a point on the page, in client pixels, falls on the tree as it's drawn just now: its leaf masses, or its trunk. */
  treeAt: (x: number, y: number) => boolean;
  /** Where a point on the clouds' sky (degrees across the shot and up from the eye) falls on the page, in client pixels. */
  sky: (across: number, up: number) => { x: number; y: number };
  /** Each cloud's box on the page, in client pixels, `at` seconds in (now, if not given): for seeing where they drift. */
  clouds: (at?: number) => { left: number; top: number; right: number; bottom: number }[];
}

/* ─── Camera ───────────────────────────────────────────────────── */

const LINE = new THREE.Vector3().subVectors(TARGET, EYE);
const REACH = LINE.length();
LINE.normalize();

/**
 * A way of looking at the scene: from where, at what, how wide, how far the picture is slid sideways (the camera's
 * film offset), and how far up or down — `lift`, as a share of the frame's height, the shift lens's other way.
 */
interface Framing {
  position: THREE.Vector3;
  target: THREE.Vector3;
  fov: number;
  shift: number;
  lift: number;
}

/**
 * Where the tree is to stand in a section's room, in the column at the screen's left: its middle across the screen
 * and its foot down it (each 0 to 1, from the left and the top), and its crown's width, as a share of the screen's.
 */
export interface TreePlace {
  centre: number;
  foot: number;
  width: number;
}

/**
 * Where the eye goes for a screen of this shape: on a wide one, the shot as
 * framed; narrower, it draws back along the same line and turns in toward
 * the tree, so the tree stays in frame; narrower still, a phone held
 * upright, it comes in close on the tree with a wider view. `phone` says how
 * far it has gone that last way, 0 to 1.
 */
const composeShot = (aspect: number) => {
  const narrow = 1 - THREE.MathUtils.smoothstep(aspect, 0.6, 1.6);
  const target = TARGET.clone().lerp(new THREE.Vector3(...SHOT.narrowTarget), narrow);
  const position = target.clone().addScaledVector(LINE, -REACH * (1 + (SHOT.drawBack - 1) * narrow));
  const phone = 1 - THREE.MathUtils.smoothstep(aspect, ...SHOT.phone.aspect);
  const phoneTarget = new THREE.Vector3(...SHOT.phone.target);
  const phoneEye = new THREE.Vector3(...SHOT.phone.position)
    .sub(phoneTarget)
    .multiplyScalar(Math.max(1, SHOT.phone.framedFor / aspect))
    .add(phoneTarget);
  target.lerp(phoneTarget, phone);
  position.lerp(phoneEye, phone);
  position.y = Math.max(position.y, groundHeight(position.x, position.z) + SHOT.minEyeHeight);
  return { position, target, phone };
};

/** The crown as drawn: its middle, and half its width, leaf masses and all. */
const CROWN = new THREE.Vector3(...TREE.crownCentre);
const CROWN_HALF = TREE.crownRadii[0] + TREE.lobeRadius[1];

/**
 * Beside a pane: how much of the clear width the crown fills; the least the
 * eye draws back, however much room there is; and the widest the view may
 * open, to fit the tree in when the eye can't go back far enough.
 */
const ASIDE = { fill: 0.62, minBack: 0.12, maxFov: 50 };

/**
 * The camera moves on the glass's own spring (the pane's and the room's, 170/28), so that opening a section is one
 * physical move — the glass sliding in and the eye drawing back land together — and a move turned back partway (home,
 * a room, home again) turns on its way rather than starting over: it keeps its speed.
 */
const MOVE_SPRING = { stiffness: 170, damping: 28 };
/** Close enough to its framing, and still enough, to call it there. */
const MOVE_REST = 1e-3;

const tanHalf = (fov: number) => Math.tan(THREE.MathUtils.degToRad(fov) / 2);

/** A framing as a list of numbers, roughly to scale with one another: to measure a move, and which way it goes. */
const featuresOf = (f: Framing) => [f.position.x, f.position.y, f.position.z, f.fov * 0.2, f.shift * 10, f.lift * 10];
const moveOf = (a: Framing, b: Framing) => {
  const fa = featuresOf(a);
  return featuresOf(b).map((v, i) => v - fa[i]);
};

/** How far the eye may go back along `dir` and stay well inside the world that's built. */
const roomBehind = (from: THREE.Vector3, dir: THREE.Vector3) => {
  const along = (from.x - FAN.apex.x) * LOOK.x + (from.z - FAN.apex.z) * LOOK.z;
  const rate = dir.x * LOOK.x + dir.z * LOOK.z;
  return rate > 1e-3 ? Math.max(0, (along - 3) / rate) : 0;
};

const probe = new THREE.PerspectiveCamera();

/** Where the trunk stands, and how much wider than drawn it counts as, to be easy to tap. */
const TRUNK_FOOT = new THREE.Vector3(0, groundHeight(0, 0), 0);
const TRUNK_REACH = 2.5;
/** How much bigger than drawn a leaf mass counts as: a fingertip is wide. */
const LOBE_REACH = 1.1;
/** The least a tap may miss the trunk by and still be on it, in pixels. */
const TRUNK_LEAST = 18;

/**
 * The shot with a pane open over the right of the screen, leaving the left
 * `clear` of its width: the eye draws back along its line, and the picture
 * slides over — as a shift lens would, with nothing turned, so the tree
 * keeps its shape — until the tree stands in the middle of what's left.
 */
const composeAside = (shot: Framing, aspect: number, clear: number): Framing => {
  if (clear >= 1) return shot;
  const dir = shot.target.clone().sub(shot.position).normalize();
  const position = shot.position.clone();
  // The crown's width wanted, in screen heights, and how far back the eye must be for it.
  const want = ASIDE.fill * clear * aspect;
  const d0 = position.distanceTo(CROWN);
  const back = Math.min(Math.max(d0 * ASIDE.minBack, CROWN_HALF / (want * tanHalf(shot.fov)) - d0), roomBehind(position, dir));
  position.addScaledVector(dir, -back);
  position.y = Math.max(position.y, groundHeight(position.x, position.z) + SHOT.minEyeHeight);
  // Still too big from as far back as the world allows: open the view a little.
  const d = position.distanceTo(CROWN);
  const fov =
    CROWN_HALF / (d * tanHalf(shot.fov)) > want
      ? Math.min(ASIDE.maxFov, THREE.MathUtils.radToDeg(2 * Math.atan(CROWN_HALF / (d * want))))
      : shot.fov;
  // Where the crown's middle would fall across the screen, -1 to 1, and where it should: the middle of the clear width.
  probe.fov = fov;
  probe.aspect = aspect;
  probe.filmOffset = 0;
  probe.position.copy(position);
  probe.lookAt(shot.target);
  probe.updateMatrixWorld();
  probe.updateProjectionMatrix();
  const at = CROWN.clone().project(probe).x;
  const shift = -(clear - 1 - at) * tanHalf(fov) * aspect * probe.getFilmWidth();
  return { position, target: shot.target.clone(), fov, shift, lift: 0 };
};

/** In a section's room, the widest the view may open to fit the tree in, where the eye can't go back far enough. */
const ROOM_MAX_FOV = 58;

/**
 * The shot in a section's room: the eye draws back along its line until the crown is as wide as `place` asks, and
 * the picture is slid across and down — a shift lens again, nothing turned, so the tree keeps its shape — until the
 * crown stands over the column's middle and the trunk's foot is where `place` puts it. Down the column it's sky
 * above the tree, for the sections' names, and the knoll under it.
 */
const composeRoom = (shot: Framing, aspect: number, place: TreePlace): Framing => {
  const dir = shot.target.clone().sub(shot.position).normalize();
  const position = shot.position.clone();
  // The crown's width wanted, in screen heights, and how far back the eye must be for it: or nearer, if it's wider.
  const want = place.width * aspect;
  const d0 = position.distanceTo(CROWN);
  const back = Math.max(-0.4 * d0, Math.min(CROWN_HALF / (want * tanHalf(shot.fov)) - d0, roomBehind(position, dir)));
  position.addScaledVector(dir, -back);
  position.y = Math.max(position.y, groundHeight(position.x, position.z) + SHOT.minEyeHeight);
  const d = position.distanceTo(CROWN);
  const fov =
    CROWN_HALF / (d * tanHalf(shot.fov)) > want
      ? Math.min(ROOM_MAX_FOV, THREE.MathUtils.radToDeg(2 * Math.atan(CROWN_HALF / (d * want))))
      : shot.fov;
  probe.fov = fov;
  probe.aspect = aspect;
  probe.filmOffset = 0;
  probe.position.copy(position);
  probe.lookAt(shot.target);
  probe.updateMatrixWorld();
  probe.updateProjectionMatrix();
  const across = CROWN.clone().project(probe).x;
  const down = TRUNK_FOOT.clone().project(probe).y;
  const shift = -(2 * place.centre - 1 - across) * tanHalf(fov) * aspect * probe.getFilmWidth();
  // Slid by `lift` of the frame's height, the picture moves twice that in the screen's -1 to 1.
  const lift = (1 - 2 * place.foot - down) / 2;
  return { position, target: shot.target.clone(), fov, shift, lift };
};

const copyFraming = (f: Framing): Framing => ({ position: f.position.clone(), target: f.target.clone(), fov: f.fov, shift: f.shift, lift: f.lift });

const mixFraming = (out: Framing, a: Framing, b: Framing, t: number) => {
  out.position.lerpVectors(a.position, b.position, t);
  out.target.lerpVectors(a.target, b.target, t);
  out.fov = THREE.MathUtils.lerp(a.fov, b.fov, t);
  out.shift = THREE.MathUtils.lerp(a.shift, b.shift, t);
  out.lift = THREE.MathUtils.lerp(a.lift, b.lift, t);
};

/**
 * The picture slid up or down the frame by `lift` of its height: the camera's view offset, which three.js keeps
 * through every change of size or field, set by hand rather than by `setViewOffset`, which would set the aspect too.
 */
const lens = (camera: THREE.PerspectiveCamera, lift: number) => {
  if (Math.abs(lift) < 1e-6) {
    if (camera.view) camera.view.enabled = false;
    return;
  }
  camera.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: lift, width: 1, height: 1 };
};

/** The camera on a framing. */
const aim = (camera: THREE.PerspectiveCamera, f: Framing) => {
  camera.position.copy(f.position);
  camera.lookAt(f.target);
  camera.fov = f.fov;
  camera.filmOffset = f.shift;
  lens(camera, f.lift);
  camera.updateProjectionMatrix();
};

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

const Shot: React.FC<{ free: boolean; fov: number; clear: number; place: TreePlace | null; motion: { moving: boolean } }> = ({ free, fov, clear, place, motion }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);
  const aspect = width / height;
  const shot = useMemo(() => composeShot(aspect), [aspect]);
  const plain = useMemo<Framing>(
    () => ({ position: shot.position, target: shot.target, fov: THREE.MathUtils.lerp(fov, SHOT.phone.fov, shot.phone), shift: 0, lift: 0 }),
    [shot, fov],
  );
  const goal = useMemo(() => (place ? composeRoom(plain, aspect, place) : composeAside(plain, aspect, clear)), [plain, aspect, clear, place]);

  // Where the camera is now, and the move it's making, if any: from where, to where, how far along (0 to 1), and how
  // fast it's going, in moves a second.
  const rig = useRef<{ now: Framing | null; from: Framing | null; to: Framing | null; p: number; v: number; size: string }>({
    now: null,
    from: null,
    to: null,
    p: 0,
    v: 0,
    size: '',
  });

  useLayoutEffect(() => {
    const r = rig.current;
    const size = `${width}x${height}`;
    camera.near = 0.5;
    camera.far = 1500;
    camera.aspect = aspect;
    // A new screen size, or the free camera let go, snaps to its framing; a pane opening or closing is a move.
    if (!r.now || size !== r.size || free || reducedMotion()) {
      r.now = copyFraming(goal);
      r.from = null;
      r.v = 0;
    } else {
      // A move turned partway keeps its speed: what it was doing, as a share of the new move, along the new move's way.
      let v = 0;
      if (r.from && r.to && r.v) {
        const was = moveOf(r.from, r.to);
        const next = moveOf(r.now, goal);
        const length = next.reduce((sum, d) => sum + d * d, 0);
        if (length > 1e-9) v = (r.v * was.reduce((sum, d, i) => sum + d * next[i], 0)) / length;
      }
      r.from = copyFraming(r.now);
      r.to = copyFraming(goal);
      r.p = 0;
      r.v = v;
    }
    r.size = size;
    motion.moving = !!r.from;
    if (free) {
      // The free camera looks about from the plain shot, unslid.
      camera.fov = plain.fov;
      camera.filmOffset = 0;
      lens(camera, 0);
      camera.updateProjectionMatrix();
    } else {
      aim(camera, r.now);
    }
  }, [camera, width, height, aspect, plain, goal, free, motion]);

  useFrame((_, delta) => {
    if (free) {
      // Walking round the tree, the eye stays above the grass.
      const floor = groundHeight(camera.position.x, camera.position.z) + SHOT.minEyeHeight;
      if (camera.position.y < floor) camera.position.y = floor;
      return;
    }
    const r = rig.current;
    if (!r.from || !r.now) return;
    // Along the move on its spring, in small steps, however long the frame was.
    const dt = Math.min(delta, 1 / 20);
    for (let t = 0; t < dt; t += 1 / 120) {
      const h = Math.min(1 / 120, dt - t);
      r.v += (MOVE_SPRING.stiffness * (1 - r.p) - MOVE_SPRING.damping * r.v) * h;
      r.p += r.v * h;
    }
    const done = Math.abs(1 - r.p) < MOVE_REST && Math.abs(r.v) < MOVE_REST;
    mixFraming(r.now, r.from, goal, done ? 1 : r.p);
    if (done) {
      r.from = null;
      r.to = null;
      r.v = 0;
      motion.moving = false;
    }
    aim(camera, r.now);
  }, -2);

  // The free camera turns about the shot's target, only so far either way, and
  // nearer or farther only so much — the world is built no farther than that.
  const limits = useMemo(() => {
    const offset = shot.position.clone().sub(shot.target);
    const turn = Math.atan2(offset.x, offset.z);
    const tilt = Math.acos(offset.y / offset.length());
    const r = THREE.MathUtils.degToRad;
    return {
      azimuth: [turn - r(SHOT.freeTurn), turn + r(SHOT.freeTurn)],
      polar: [tilt - r(SHOT.freeTilt), Math.min(Math.PI / 2 + 0.02, tilt + r(SHOT.freeTilt))],
      distance: [offset.length() * SHOT.freeReach[0], offset.length() * SHOT.freeReach[1]],
    };
  }, [shot]);

  return free ? (
    <OrbitControls
      makeDefault
      target={shot.target}
      enableDamping
      enablePan={false}
      dampingFactor={0.08}
      minAzimuthAngle={limits.azimuth[0]}
      maxAzimuthAngle={limits.azimuth[1]}
      minPolarAngle={limits.polar[0]}
      maxPolarAngle={limits.polar[1]}
      minDistance={limits.distance[0]}
      maxDistance={limits.distance[1]}
    />
  ) : null;
};

/* ─── Pace ─────────────────────────────────────────────────────── */

/**
 * What's still on its way somewhere, so a paused scene draws on until it's there: the season's colours turning, the
 * night coming on or going, the air stilling or stirring again, the clouds thinning or coming back. Each is set as it
 * starts, in a layout effect, and cleared by its own frame once it's arrived.
 */
interface Settling {
  season: boolean;
  dusk: boolean;
  calm: boolean;
  clouds: boolean;
}

/**
 * Draws a frame only as often as the scene needs: `PACE.calm` a second, and
 * the `PACE.full` rate only while the wind has a leaf or the camera is on the
 * move. An idle scene spends nearly all its life at the calm rate, so the
 * GPU does half the work or less. Paused — covered by something — it draws
 * nothing at all once it's up, the camera's at rest and nothing's still
 * turning (`Settling`), until it's let go or something changes (`wake`). Only when the Canvas is set to draw nothing on its
 * own (`frameloop="never"`); any other Canvas draws at its own pace.
 */
const Pacer: React.FC<{
  wind: Gusts;
  stars: ShootingStars;
  motion: { moving: boolean };
  settling: Settling;
  drawn: { frames: number };
  paused: boolean;
  /** Changes whenever something the scene shows does, so a paused scene draws it in. */
  wake: string;
}> = ({ wind, stars, motion, settling, drawn, paused, wake }) => {
  const frameloop = useThree((s) => s.frameloop);

  useEffect(() => {
    if (frameloop !== 'never') return;
    let raf = 0;
    let last = -Infinity;
    const busy = () => motion.moving || settling.season || settling.dusk || settling.calm || settling.clouds;
    const tick = (now: number) => {
      if (paused && drawn.frames >= 2 && !busy()) return;
      raf = requestAnimationFrame(tick);
      // A little slack, so a 60 Hz screen asked for 30 shows every other frame rather than drifting.
      if (now - last < 1000 / (wind.carrying || motion.moving || stars.falling ? PACE.full : PACE.calm) - 2) return;
      last = now;
      advance(now / 1000);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [wind, stars, motion, settling, drawn, paused, frameloop, wake]);

  // A canvas resized is a canvas cleared: paused, it's drawn once more at its new size, so the scene round the
  // edges of what covers it stays.
  const size = useThree((s) => s.size);
  useEffect(() => {
    if (!paused || frameloop !== 'never' || drawn.frames < 2) return;
    const raf = requestAnimationFrame((now) => advance(now / 1000));
    return () => cancelAnimationFrame(raf);
  }, [size, paused, frameloop, drawn]);

  return null;
};

/* ─── Wind and season ──────────────────────────────────────────── */

const tmp = new THREE.Vector3();
const spot = new THREE.Vector3();
const middle = new THREE.Vector3();
const rim = new THREE.Vector3();
const across = new THREE.Vector3();
const tap = new THREE.Vector2();
const onPage = new THREE.Vector2();
const edge = new THREE.Vector2();
const along = new THREE.Vector2();
const tmp2 = new THREE.Vector2();

/** How far `p` is from the line from `a` to `b`, all on the page. */
const offSegment = (p: THREE.Vector2, a: THREE.Vector2, b: THREE.Vector2) => {
  along.subVectors(b, a);
  const t = THREE.MathUtils.clamp(along.dot(tmp2.subVectors(p, a)) / Math.max(along.lengthSq(), 1e-6), 0, 1);
  return tmp2.copy(a).addScaledVector(along, t).distanceTo(p);
};

/**
 * Beside a pane, the field calms: of the daisies that sway, only this share
 * goes on swaying, while the tree sways on. How fast it calms, and how fast
 * it wakes again at home, in shares a second.
 */
const FLOWERS_BESIDE = 0.05;
/** How long the clouds take to thin away beside a pane, or come back: about as long as the camera's own move takes to settle. */
const CLOUDS_THIN_S = 1.2;
const CALMING = 0.4;
const WAKING = 0.8;

/** Steps the wind and moves the leaf masses' shadows with the crown. Runs before anything else each frame. */
const useWind = (wind: Gusts, model: MapleModel, uniforms: SceneUniforms) => {
  useFrame((_, dt) => {
    wind.update(Math.min(dt, 1 / 20));
    uniforms.uTime.value = wind.time;
    uniforms.uGust.value = wind.level;
    for (let i = 0; i < model.lobes.length; i++) {
      const lobe = model.lobes[i];
      sway(lobe.centre, wind.time, wind.level, tmp).add(lobe.centre);
      uniforms.uLobes.value[i].set(tmp.x, tmp.y, tmp.z, lobe.radius);
    }
  }, -1);
};

/** A change of season is a slow turn of the colours, not a cut. Once they've turned, it rests. */
const useSeason = (uniforms: SceneUniforms, season: Season, settling: Settling) => {
  const turn = useMemo(() => {
    const p = PALETTES[season];
    const pairs: [THREE.Vector3, THREE.Vector3][] = [];
    const pair = (from: THREE.Vector3[], to: string[]) => to.forEach((hex, i) => pairs.push([from[i], rgb(hex)]));
    pair(uniforms.uLeaf.value, p.leaf);
    pair(uniforms.uLeafAlt.value, p.leafAlt);
    pair(uniforms.uGrass.value, p.grass);
    pair([uniforms.uGrassPatch.value], [p.grassPatch]);
    pair(uniforms.uGrove.value, p.grove);
    return { pairs, settled: false };
  }, [uniforms, season]);
  useLayoutEffect(() => {
    settling.season = true;
  }, [turn, settling]);

  useFrame((_, dt) => {
    if (turn.settled) return void (settling.season = false);
    const k = 1 - Math.exp(-Math.min(dt, 1 / 20) * 2.2);
    let left = 0;
    for (const [colour, target] of turn.pairs) {
      colour.lerp(target, k);
      left = Math.max(left, colour.distanceToSquared(target));
    }
    if (left < 1e-7) {
      for (const [colour, target] of turn.pairs) colour.copy(target);
      turn.settled = true;
      settling.season = false;
    }
  });
};

/** Night comes on, and goes, as dusk would: over a few seconds, eased at either end, not a cut. Then it rests. */
const useDusk = (uniforms: SceneUniforms, dusk: boolean, settling: Settling) => {
  const at = useRef(uniforms.uDusk.value);
  useLayoutEffect(() => {
    settling.dusk = at.current !== (dusk ? 1 : 0);
  }, [dusk, settling]);
  useFrame((_, dt) => {
    const want = dusk ? 1 : 0;
    if (at.current === want) return void (settling.dusk = false);
    const by = Math.min(dt, 1 / 20) / EVENING.turn;
    at.current = want > at.current ? Math.min(want, at.current + by) : Math.max(want, at.current - by);
    uniforms.uDusk.value = THREE.MathUtils.smoothstep(at.current, 0, 1);
    settling.dusk = at.current !== want;
  });
};

/** How long the room's tree takes to come into its own, within the camera's move, and to go back to its own at home. */
const CALM_S = { still: 1.1, stir: 1.4 };

/**
 * In a section's room (`uCalm`) the trunk widens (`TREE.roomGirth`), so the tree reads as sturdy at its small size,
 * and what the wind carries is put away, as it would only cross the glass. The tree sways on, as ever. At home it
 * goes back to its own girth, and the wind carries things again.
 */
const useCalm = (uniforms: SceneUniforms, calm: boolean, settling: Settling) => {
  const at = useRef(uniforms.uCalm.value);
  useLayoutEffect(() => {
    settling.calm = at.current !== (calm ? 1 : 0);
  }, [calm, settling]);
  useFrame((_, dt) => {
    const want = calm ? 1 : 0;
    if (at.current === want) return void (settling.calm = false);
    const by = Math.min(dt, 1 / 20) / (calm ? CALM_S.still : CALM_S.stir);
    at.current = reducedMotion() ? want : want > at.current ? Math.min(want, at.current + by) : Math.max(want, at.current - by);
    uniforms.uCalm.value = THREE.MathUtils.smoothstep(at.current, 0, 1);
    settling.calm = at.current !== want;
  });
};

/* ─── The scene ────────────────────────────────────────────────── */

const MapleScene: React.FC<{
  season: Season;
  /** Night (dark mode): a night sky with the stars out, and the land lit by the moon. Turns over a few seconds when it changes. */
  dusk?: boolean;
  freeCamera?: boolean;
  /** Field of view, top to bottom, in degrees; the shot is framed round it. */
  fov?: number;
  /**
   * How much of the screen's width, from its left edge, is still the scene's
   * own — less than 1 while something covers the right of it. The camera
   * draws back and slides the picture over, so the tree stands in what's left.
   */
  clear?: number;
  /**
   * In a section's room, where the tree stands in the column at the left: where it stands, and how big. Over
   * `clear`, when it's given.
   */
  place?: TreePlace | null;
  /** Hold the wind: no gust or breeze begins, and the tree only sways. */
  still?: boolean;
  /** Still the air altogether: the tree comes to rest, its trunk sturdier, and what the wind carries is put away. */
  calm?: boolean;
  /** Covered: stop drawing, once the scene is up and the camera's at rest, until this goes false. */
  paused?: boolean;
  /** Called once, when the scene has drawn its first frames. */
  onReady?: () => void;
  handle?: React.MutableRefObject<MapleHandle | null>;
}> = ({ season, dusk = false, freeCamera = false, fov = SHOT.fov, clear = 1, place = null, still = false, calm = false, paused = false, onReady, handle }) => {
  const camera = useThree((s) => s.camera);
  const gl = useThree((s) => s.gl);
  const get = useThree((s) => s.get);

  const initialSeason = useRef(season).current;
  // Opened in dark mode, it's evening from the first frame: the light only turns when it's changed.
  const initialDusk = useRef(dusk).current;
  // Opened on a section (its address), the air's still and the clouds thinned away from the first frame.
  const initialCalm = useRef(calm).current;
  const initialStill = useRef(still).current;
  const world = useMemo(() => {
    const model = buildMaple();
    const atlas = makeLeafAtlas();
    const tuftAtlas = makeTuftAtlas();
    const daisyAtlas = makeDaisyAtlas();
    const groveAtlas = makeGroveAtlas();
    const puffAtlas = makePuffAtlas();
    const uniforms = createUniforms(initialSeason, initialDusk);
    uniforms.uCalm.value = initialCalm ? 1 : 0;

    // Where the crown's shadow falls on level ground at the tree's foot, and how far it can reach.
    const sun = uniforms.uCastSun.value;
    const foot = (c: THREE.Vector3) => c.clone().addScaledVector(sun, -c.y / sun.y);
    const shadowCentre = foot(model.lobes.reduce((acc, l) => acc.add(l.centre), new THREE.Vector3()).divideScalar(model.lobes.length));
    const reach = Math.max(
      ...model.lobes.map((l) => {
        const f = foot(l.centre);
        return Math.hypot(f.x - shadowCentre.x, f.z - shadowCentre.z) + l.radius / sun.y;
      }),
    );

    // Each leaf mass's dark heart, squashed as its leaves are.
    const cores = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), makeCoreMaterial(uniforms), model.lobes.length);
    const place = new THREE.Matrix4();
    model.lobes.forEach((l, i) => {
      const r = l.radius * 0.66;
      cores.setMatrixAt(i, place.makeScale(r, r * 0.82, r).setPosition(l.centre));
    });
    cores.frustumCulled = false;

    const ground = buildGround();
    const grove = buildGrove();
    // The woods beyond the lake, as the lake mirrors them.
    const woodsLine = buildWoodsLine(grove);
    const nearRidge = buildRidge(NEAR_RIDGE, nearRidgeHeight);
    const farRidge = buildRidge(FAR_RIDGE, farRidgeHeight);
    const sky = makeSkyMaterial(uniforms);
    const skyline = [ground, nearRidge, farRidge].map((g) => g.getAttribute('position').array as Float32Array);

    return {
      model,
      atlas,
      tuftAtlas,
      daisyAtlas,
      groveAtlas,
      puffAtlas,
      woodsLine,
      cores,
      uniforms,
      drawn: { frames: 0 },
      motion: { moving: false },
      settling: { season: false, dusk: false, calm: false, clouds: false } as Settling,
      wind: new Gusts(Math.random),
      stars: new ShootingStars(sky.uniforms as never, [...skyline, groveTops(grove)], model.lobes),
      geometry: {
        ground,
        tufts: buildTufts(),
        daisies: buildDaisies(),
        grove,
        clouds: buildClouds(),
        nearRidge,
        farRidge,
        sky: new THREE.SphereGeometry(600, 48, 24),
      },
      material: {
        leaves: makeLeafMaterial(uniforms, atlas),
        wood: makeWoodMaterial(uniforms),
        ground: makeGroundMaterial(uniforms, shadowCentre, reach + 0.5, woodsLine),
        tufts: makeTuftMaterial(uniforms, tuftAtlas, shadowCentre, reach + 0.5),
        daisies: makeDaisyMaterial(uniforms, daisyAtlas, shadowCentre, reach + 0.5),
        grove: makeGroveMaterial(uniforms, groveAtlas),
        clouds: makeCloudMaterial(uniforms, puffAtlas),
        nearRidge: makeRidgeMaterial(uniforms, SCENE_COLOURS.ridgeNear, 0.42),
        farRidge: makeRidgeMaterial(uniforms, SCENE_COLOURS.ridgeFar, 0.55),
        sky,
      },
    };
  }, [initialSeason, initialDusk, initialCalm]);
  useLayoutEffect(() => {
    if (initialStill) world.material.clouds.uniforms.uThin.value = 1;
  }, [world, initialStill]);

  useEffect(
    () => () => {
      world.model.wood.dispose();
      world.model.leaves.dispose();
      world.atlas.dispose();
      world.tuftAtlas.dispose();
      world.daisyAtlas.dispose();
      world.groveAtlas.dispose();
      world.puffAtlas.dispose();
      world.woodsLine.dispose();
      world.cores.geometry.dispose();
      world.cores.dispose();
      (world.cores.material as THREE.Material).dispose();
      Object.values(world.geometry).forEach((g) => g.dispose());
      Object.values(world.material).forEach((m) => m.dispose());
    },
    [world],
  );

  useEffect(() => {
    gl.setClearColor(SCENE_COLOURS.skyHorizon);
  }, [gl]);

  useEffect(() => {
    if (!handle) return;
    const { wind } = world;
    handle.current = {
      gust: () => wind.trigger(),
      glitch: () => landing(world.uniforms, world.uniforms.uTime.value),
      shootingStar: () => world.stars.launch(get().camera as THREE.PerspectiveCamera),
      nextGust: () => (wind.blowing ? 0 : Math.max(0, wind.nextAt - wind.time)),
      view: () => {
        const { camera: eye, controls } = get();
        const target = (controls as { target?: THREE.Vector3 } | null)?.target ?? null;
        return { position: eye.position, target, fov: (eye as THREE.PerspectiveCamera).fov };
      },
      frames: () => world.drawn.frames,
      sky: (across, up) => {
        const { camera: eye, gl: renderer } = get();
        const box = renderer.domElement.getBoundingClientRect();
        spot.copy(skyPoint(across, up)).project(eye);
        return { x: box.left + ((spot.x + 1) / 2) * box.width, y: box.top + ((1 - spot.y) / 2) * box.height };
      },
      clouds: (at = wind.time) => {
        const { camera: eye, gl: renderer } = get();
        const box = renderer.domElement.getBoundingClientRect();
        const side = new THREE.Vector3().setFromMatrixColumn(eye.matrixWorld, 0).setY(0).normalize();
        const page = (p: THREE.Vector3) => {
          spot.copy(p).project(eye);
          return { x: box.left + ((spot.x + 1) / 2) * box.width, y: box.top + ((1 - spot.y) / 2) * box.height };
        };
        return CLOUD_BOXES.map((c) => {
          const middle = driftedCentre(c.centre, at);
          const a = page(middle.clone().addScaledVector(side, c.left).setY(middle.y + c.top));
          const b = page(middle.clone().addScaledVector(side, c.right).setY(middle.y + c.bottom));
          return { left: Math.min(a.x, b.x), top: Math.min(a.y, b.y), right: Math.max(a.x, b.x), bottom: Math.max(a.y, b.y) };
        });
      },
      treeAt: (x, y) => {
        const { camera: eye, gl: renderer } = get();
        const box = renderer.domElement.getBoundingClientRect();
        const toPage = (p: THREE.Vector3, out: THREE.Vector2) => {
          spot.copy(p).project(eye);
          out.set(box.left + ((spot.x + 1) / 2) * box.width, box.top + ((1 - spot.y) / 2) * box.height);
          return spot.z < 1;
        };
        tap.set(x, y);
        across.setFromMatrixColumn(eye.matrixWorld, 0);
        // A leaf mass where it's swayed to this frame, as far across as it is wide.
        for (let i = 0; i < world.model.lobes.length; i++) {
          const lobe = world.uniforms.uLobes.value[i];
          middle.set(lobe.x, lobe.y, lobe.z);
          if (!toPage(middle, onPage)) continue;
          rim.copy(middle).addScaledVector(across, lobe.w * LOBE_REACH);
          toPage(rim, edge);
          if (tap.distanceTo(onPage) <= onPage.distanceTo(edge)) return true;
        }
        // The trunk, from its foot to the middle of the crown.
        rim.set(TREE.trunkRadius * TRUNK_REACH, 0, 0).add(TRUNK_FOOT);
        toPage(TRUNK_FOOT, onPage);
        toPage(rim, edge);
        const width = Math.max(TRUNK_LEAST, onPage.distanceTo(edge));
        toPage(CROWN, edge);
        return offSegment(tap, onPage, edge) <= width;
      },
    };
    return () => {
      handle.current = null;
    };
  }, [handle, world, get]);

  useWind(world.wind, world.model, world.uniforms);
  useSeason(world.uniforms, season, world.settling);
  useDusk(world.uniforms, dusk, world.settling);
  useCalm(world.uniforms, calm, world.settling);

  useEffect(() => {
    world.wind.held = still;
  }, [world, still]);

  const held = useRef(still);
  held.current = still;
  useFrame((_, dt) => {
    const share = world.material.daisies.uniforms.uSwayShare;
    const want = held.current ? FLOWERS_BESIDE : 1;
    if (share.value === want) return;
    const by = Math.min(dt, 1 / 20) * (want < share.value ? CALMING : WAKING);
    share.value = want < share.value ? Math.max(want, share.value - by) : Math.min(want, share.value + by);
  });

  // Ready once two frames are up: the first can still be compiling its shaders.
  const ready = useRef(onReady);
  ready.current = onReady;
  const told = useRef(false);
  useFrame(() => {
    if (told.current || world.drawn.frames < 2) return;
    told.current = true;
    ready.current?.();
  }, 2);

  const sky = useRef<THREE.Mesh>(null);
  useFrame(() => {
    sky.current?.position.copy(camera.position);
    world.drawn.frames++;
  });

  // Beside a pane the clouds thin away, as the camera makes its move, and come back as it's closed: the sections'
  // stack stands at the top left then, in the clouds' path (BAND in clouds.ts), and its words keep clear sky behind them.
  useLayoutEffect(() => {
    world.settling.clouds = world.material.clouds.uniforms.uThin.value !== (still ? 1 : 0);
  }, [world, still]);
  useFrame((_, dt) => {
    const thin = world.material.clouds.uniforms.uThin;
    const want = held.current ? 1 : 0;
    if (thin.value === want) return void (world.settling.clouds = false);
    if (reducedMotion()) thin.value = want;
    else {
      const by = Math.min(dt, 1 / 20) / CLOUDS_THIN_S;
      thin.value = want > thin.value ? Math.min(want, thin.value + by) : Math.max(want, thin.value - by);
    }
    world.settling.clouds = thin.value !== want;
  });

  // By night the sky is clear, and now and then a star falls in it: not with a pane open, nor for anyone who'd rather
  // nothing moved that needn't. The clouds, dissolved by then (or thinned away beside a pane), stop being drawn at all.
  const clouds = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    const night = world.uniforms.uDusk.value;
    if (clouds.current) clouds.current.visible = night < 1 && world.material.clouds.uniforms.uThin.value < 1;
    world.stars.update(Math.min(dt, 1 / 10), camera as THREE.PerspectiveCamera, night === 1, !held.current && !world.motion.moving && !reducedMotion());
  });

  // The holograms flicker and glitch, and the grass glitches where they come down (DIGITAL): not with a pane open, nor
  // for anyone who'd rather nothing moved that needn't.
  useFrame(() => {
    world.uniforms.uGlitchOn.value = !held.current && !reducedMotion() ? 1 : 0;
  });

  // What the wind carries — a leaf in flight, the lines of a gust or a breeze — is put away in a section's room, where
  // it would only pass behind the glass, a blur. It's there again at home.
  const carried = useRef<THREE.Group>(null);
  useFrame(() => {
    if (carried.current) carried.current.visible = world.uniforms.uCalm.value < 1;
  });

  return (
    <>
      <Pacer
        wind={world.wind}
        stars={world.stars}
        motion={world.motion}
        settling={world.settling}
        drawn={world.drawn}
        paused={paused}
        wake={`${season}:${dusk}:${calm}:${still}`}
      />
      <Shot free={freeCamera} fov={fov} clear={clear} place={place} motion={world.motion} />
      <mesh ref={sky} geometry={world.geometry.sky} material={world.material.sky} renderOrder={1} frustumCulled={false} />
      <mesh ref={clouds} geometry={world.geometry.clouds} material={world.material.clouds} />
      <mesh geometry={world.geometry.farRidge} material={world.material.farRidge} />
      <mesh geometry={world.geometry.nearRidge} material={world.material.nearRidge} />
      <mesh geometry={world.geometry.ground} material={world.material.ground} />
      <mesh geometry={world.geometry.grove} material={world.material.grove} />
      <mesh geometry={world.geometry.tufts} material={world.material.tufts} />
      <mesh geometry={world.geometry.daisies} material={world.material.daisies} />
      <mesh geometry={world.model.wood} material={world.material.wood} />
      <primitive object={world.cores} />
      <mesh geometry={world.model.leaves} material={world.material.leaves} />
      <group ref={carried}>
        <Flights model={world.model} wind={world.wind} uniforms={world.uniforms} atlas={world.atlas} />
      </group>
      <InkPass />
    </>
  );
};

export default MapleScene;
