// one step of one flower of portrait
import { Dot } from './portraitDots';

// how long each flower takes to come in, and the cursor's reach
export const WAY = 2600;
const LENS = 0.11;

// grows out of the bud onto its place, then the cursor pushes it and a spring brings it home
export function stepDot(
  d: Dot,
  age: number,
  going: number,
  lens: [number, number] | null,
) {
  let moving = false;
  const g = Math.max(0, Math.min(1, (age - d.delay) / WAY));
  const e = 1 - Math.pow(1 - g, 3);
  // in color on its way in, grey on the way back
  const tint = going < 0 ? 0 : 1 - g;
  d.tint += (tint - d.tint) * (tint > d.tint ? 0.06 : 0.12);
  if (Math.abs(tint - d.tint) > 0.01) moving = true;
  if (g < 1) {
    const fx = d.from[0] + (d.hx - d.from[0]) * e - 0.5;
    const fy = d.from[1] + (d.hy - d.from[1]) * e - 0.5;
    const turn = -(1 - e) * d.back;
    const x = 0.5 + fx * Math.cos(turn) - fy * Math.sin(turn);
    const y = 0.5 + fx * Math.sin(turn) + fy * Math.cos(turn);
    const k = going < 0 ? 0.25 : 1;
    d.x += (x - d.x) * k;
    d.y += (y - d.y) * k;
    d.vx = d.vy = 0;
    moving = true;
  }
  if (lens) {
    const dx = d.x - lens[0];
    const dy = d.y - lens[1];
    const dist = Math.hypot(dx, dy) || 1;
    if (dist < LENS) {
      const f = (1 - dist / LENS) * 0.004;
      d.vx += (dx / dist) * f;
      d.vy += (dy / dist) * f;
      d.hot = Math.min(1, d.hot + 0.12);
    } else d.hot = Math.max(0, d.hot - 0.02);
  } else d.hot = Math.max(0, d.hot - 0.02);
  d.vx = (d.vx + (d.hx - d.x) * 0.045) * 0.84;
  d.vy = (d.vy + (d.hy - d.y) * 0.045) * 0.84;
  d.x += d.vx;
  d.y += d.vy;
  d.a += d.va + (Math.abs(d.vx) + Math.abs(d.vy)) * 4;
  if (d.hot > 0 || Math.abs(d.vx) + Math.abs(d.vy) > 1e-5) moving = true;
  return {
    show: Math.min(1, g * 2.5),
    colour: Math.max(d.hot, d.tint),
    grown: 0.3 + 0.7 * e,
    spun: (1 - e) * 2,
    moving,
  };
}
