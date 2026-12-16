// portrait in the about section, drawn in flowers on a canvas around the slot
// (parts in ./portraitDots, motion in ./portraitStep)
import { Dot, SHADES, Sprite } from './portraitDots';
import { stepDot, WAY } from './portraitStep';
import { between } from '../random';

// flower size (of the portrait's width), how much it follows the light, how much quicker the way back is
const SIZE = 0.026;
const SPREAD = 1.1;
const BACK = 1.8;
// counts as whole a little before the end, since the last bit of the way is hardly seen
const NEARLY = 1000;
// how far the canvas reaches past the slot, and the max sharpness: more costs a lot and isn't seen
const PAD = 0.4;
const SHARP = 1.5;

export function flowerPortrait(
  cv: HTMLCanvasElement,
  slot: HTMLElement,
  dots: Dot[],
  sprites: Sprite[],
) {
  const ctx = cv.getContext('2d')!;
  let size = 0;
  let ox = 0;
  let oy = 0;
  let dpr = 1;
  // progress (ms) and direction, and whether anything moves, so a still picture isn't redrawn
  const whole = Math.max(...dots.map((d) => d.delay)) + WAY;
  let age = 0;
  let isWhole = false;
  let going = 0;
  let last = 0;
  let busy = true;
  let frame = 0;
  let mouse: [number, number] | null = null;
  let lens: [number, number] | null = null;

  const resize = () => {
    dpr = Math.min(SHARP, devicePixelRatio || 1);
    const box = cv.parentElement!.getBoundingClientRect();
    const s = slot.getBoundingClientRect();
    size = s.width;
    ox = oy = Math.round(size * PAD);
    const side = size + ox * 2;
    Object.assign(cv.style, {
      left: `${s.left - box.left - ox}px`,
      top: `${s.top - box.top - oy}px`,
      width: `${side}px`,
      height: `${side}px`,
    });
    cv.width = cv.height = Math.round(side * dpr);
    busy = true;
  };

  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const dt = Math.min(50, now - (last || now));
    last = now;
    age = Math.max(0, Math.min(whole, age + dt * (going < 0 ? -BACK : going)));
    if ((going > 0 && age < whole) || (going < 0 && age > 0)) busy = true;
    const nowWhole = going >= 0 && age >= whole - NEARLY;
    if (nowWhole !== isWhole) {
      isWhole = nowWhole;
      slot.dispatchEvent(
        new CustomEvent('portrait-whole', { detail: isWhole }),
      );
    }
    if (!busy) return;
    if (mouse) {
      lens = lens ?? [mouse[0], mouse[1]];
      lens[0] += (mouse[0] - lens[0]) * 0.25;
      lens[1] += (mouse[1] - lens[1]) * 0.25;
    } else lens = null;
    busy = !!lens || (going > 0 ? age < whole : going < 0 && age > 0);
    const S = size * dpr;
    const X = ox * dpr;
    const Y = oy * dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const d of dots) {
      if (age < d.delay) continue;
      const { show, colour, grown, spun, moving } = stepDot(
        d,
        age,
        going,
        lens,
      );
      if (moving) busy = true;
      const s = S * SIZE * (0.2 + d.v * SPREAD) * (1 + d.hot * 0.6) * grown;
      if (s < 0.3) continue;
      const a = d.a - spun;
      ctx.setTransform(
        Math.cos(a),
        Math.sin(a),
        -Math.sin(a),
        Math.cos(a),
        X + d.x * S,
        Y + d.y * S,
      );
      // fainter where the photo is darker, less so in color
      const faint = 0.25 + d.v * 0.75;
      ctx.globalAlpha = (faint + (1 - faint) * colour) * show;
      const shade = sprites[d.k][Math.round(colour * (SHADES - 1))];
      ctx.drawImage(shade, -s / 2, -s / 2, s, s);
    }
    ctx.globalAlpha = 1;
  };

  const at = (e: PointerEvent): [number, number] => {
    const r = slot.getBoundingClientRect();
    return [(e.clientX - r.left) / size, (e.clientY - r.top) / size];
  };
  const move = (e: PointerEvent) => {
    mouse = at(e);
    busy = true;
  };
  const leave = () => (mouse = null);
  // a click blows the flowers away, the nearer the harder
  const blow = (e: PointerEvent) => {
    const [mx, my] = at(e);
    for (const d of dots) {
      const dx = d.x - mx;
      const dy = d.y - my;
      const dist = Math.hypot(dx, dy) || 0.01;
      const f = between(0.04, 0.09) / (0.3 + dist * 2);
      d.vx += (dx / dist) * f;
      d.vy += (dy / dist) * f;
      d.hot = 1;
      d.va = between(-0.06, 0.06);
      setTimeout(() => (d.va = between(-0.008, 0.008)), 1600);
    }
    busy = true;
  };
  slot.addEventListener('pointermove', move);
  slot.addEventListener('pointerleave', leave);
  slot.addEventListener('click', blow);
  resize();

  return {
    resize,
    // comes in from the bud or goes back; with reduced motion it's just there
    show(on: boolean, calm: boolean) {
      if (calm) {
        if (on) age = whole;
        going = 0;
      } else going = on ? 1 : -1;
      busy = true;
    },
    // drawn only while on screen; if it was going away when it left, it's cleared
    run(on: boolean) {
      cancelAnimationFrame(frame);
      last = 0;
      if (on) frame = requestAnimationFrame(draw);
      else if (going < 0) {
        age = 0;
        going = 0;
        dots.forEach((d) => (d.tint = 1));
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, cv.width, cv.height);
      }
    },
    destroy() {
      cancelAnimationFrame(frame);
      slot.removeEventListener('pointermove', move);
      slot.removeEventListener('pointerleave', leave);
      slot.removeEventListener('click', blow);
    },
  };
}
