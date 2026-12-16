// a planted flower winding down from its spin onto its resting angle
import type { Round } from './flowerBodies';

export interface WindDown {
  a0: number;
  v0: number;
  target: number;
  ms: number;
  start: number;
}

// a wind-down from an angle and speed (deg/s) to a resting angle far enough ahead to slow evenly
export function windDown(a0: number, v0: number, rest: number): WindDown {
  const dir = v0 < 0 ? -1 : 1;
  let target = rest;
  let ms = 1200;
  for (let k = -2; k < 8; k++) {
    target = rest + 360 * k * dir;
    const way = (target - a0) * dir;
    ms = Math.min(3200, Math.max(1200, (way / 90) * 1000 + 600));
    if (way >= Math.max(20, (Math.abs(v0) * ms) / 1000 / 2)) break;
  }
  return { a0, v0, target, ms, start: performance.now() };
}

// moves a flower along its wind-down; says when it's over
export function turning(b: Round & { turn: WindDown | null }) {
  const { a0, v0, target, ms, start } = b.turn!;
  const t = Math.min(1, (performance.now() - start) / ms);
  b.a = (2 * t ** 3 - 3 * t * t + 1) * a0 + (t ** 3 - 2 * t * t + t) * ((v0 * ms) / 1000) + (3 * t * t - 2 * t ** 3) * target;
  if (t < 1) return false;
  b.turn = null;
  b.rest = target;
  b.va = 0;
  return true;
}
