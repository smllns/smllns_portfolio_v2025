// how planted flowers move: follow the hand, glide, bounce, push apart and swing back

export interface Round {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
  va: number;
  rest: number;
  held: boolean;
  tx: number;
  ty: number;
  fly: boolean;
}

// one step: follow the target softly, or drift and slow down
export function travel(b: Round) {
  if (b.held || b.fly) {
    const k = b.fly ? 0.06 : 0.22;
    const nx = b.x + (b.tx - b.x) * k;
    const ny = b.y + (b.ty - b.y) * k;
    b.vx = nx - b.x;
    b.vy = ny - b.y;
    b.x = nx;
    b.y = ny;
    if (b.fly && Math.hypot(b.tx - b.x, b.ty - b.y) < 0.5) {
      b.fly = false;
      b.vx = b.vy = 0;
    }
  } else {
    b.x += b.vx;
    b.y += b.vy;
    b.vx *= 0.94;
    b.vy *= 0.94;
  }
}

// keep within a box, bouncing off its sides
export function keepWithin(
  b: Round,
  left: number,
  right: number,
  top: number,
  bottom: number,
) {
  if (b.x < left) {
    b.x = left;
    b.vx = Math.abs(b.vx) * 0.6;
  }
  if (b.x > right) {
    b.x = right;
    b.vx = -Math.abs(b.vx) * 0.6;
  }
  if (b.y < top) {
    b.y = top;
    b.vy = Math.abs(b.vy) * 0.6;
  }
  if (b.y > bottom) {
    b.y = bottom;
    b.vy = -Math.abs(b.vy) * 0.6;
  }
}

// not held, not flying, hardly moving
export const still = (b: Round) =>
  !b.held &&
  !b.fly &&
  Math.abs(b.vx) + Math.abs(b.vy) <= 0.02 &&
  Math.abs(b.va) <= 0.005;

// push overlapping flowers apart (a held one stays put) and bounce them; says if any were pushed
export function pushApart(bodies: Round[]) {
  let pushed = false;
  for (let i = 0; i < bodies.length; i++)
    for (let j = i + 1; j < bodies.length; j++) {
      const p = bodies[i];
      const q = bodies[j];
      const dx = q.x - p.x;
      const dy = q.y - p.y;
      const d = Math.hypot(dx, dy) || 1;
      const min = (p.r + q.r) * 0.8;
      if (d >= min) continue;
      const nx = dx / d;
      const ny = dy / d;
      const push = (min - d) / 2;
      pushed = true;
      if (!p.held) {
        p.x -= nx * push;
        p.y -= ny * push;
      }
      if (!q.held) {
        q.x += nx * push;
        q.y += ny * push;
      }
      const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
      if (rel < 0) {
        const imp = -rel * 0.7;
        if (!p.held) {
          p.vx -= nx * imp;
          p.vy -= ny * imp;
        }
        if (!q.held) {
          q.vx += nx * imp;
          q.vy += ny * imp;
        }
        p.va -= imp * 0.3;
        q.va += imp * 0.3;
      }
    }
  return pushed;
}

// keep at least min away from (cx, cy), bouncing off; says if it had to move
export function keepOff(b: Round, cx: number, cy: number, min: number) {
  const dx = b.x - cx;
  const dy = b.y - cy;
  const d = Math.hypot(dx, dy) || 1;
  if (d >= min) return false;
  const nx = dx / d;
  const ny = dy / d;
  const vn = b.vx * nx + b.vy * ny;
  b.x = cx + nx * min;
  b.y = cy + ny * min;
  if (vn < 0) {
    b.vx -= 1.6 * vn * nx;
    b.vy -= 1.6 * vn * ny;
  }
  return true;
}

// swing back to the resting angle, leaning up to 18 degrees with sideways speed
export function swing(b: Round) {
  b.va += (b.rest + Math.max(-18, Math.min(18, b.vx * 1.6)) - b.a) * 0.06;
  b.va = Math.max(-5, Math.min(5, b.va * 0.85));
  b.a += b.va;
}
