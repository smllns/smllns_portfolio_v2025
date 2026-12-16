// planted flowers in a small physics world inside the hero; past one of each, the oldest fades away
import gsap from 'gsap';
import { FLOWERS, flowerSrc, setBright } from '@/lib/flowers';
import type { Turn } from './plateSpinner';
import {
  keepOff,
  keepWithin,
  pushApart,
  Round,
  still,
  swing,
  travel,
} from './flowerBodies';
import { whenDragged } from './touchDrag';
import { wordsAbove } from './wordsAbove';
import { turning, windDown, WindDown } from './windDown';
import { between } from '../random';

// at most one of each flower
const MOST = FLOWERS.length;

interface Body extends Round {
  el: HTMLDivElement;
  size: number;
  out: boolean;
  turn: WindDown | null;
}

export function createGarden(
  hero: HTMLElement,
  plate: HTMLElement,
  calm: boolean,
) {
  const bodies: Body[] = [];
  let running = false;
  const clearWords = wordsAbove(hero);
  const box = () => hero.getBoundingClientRect();
  const local = (e: PointerEvent): [number, number] => {
    const r = box();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const plateCentre = (): [number, number] => {
    const p = plate.getBoundingClientRect(),
      r = box();
    return [p.left + p.width / 2 - r.left, p.top + p.height / 2 - r.top];
  };
  const paint = (b: Body) => {
    b.el.style.transform = `translate(${b.x - b.size / 2}px, ${b.y - b.size / 2}px) rotate(${b.a}deg)`;
  };

  const step = () => {
    const { width, height } = box();
    let pushed = false;
    for (const b of bodies) {
      travel(b);
      // keep the whole flower and its shadow on screen; the shadow needs more room below
      const half = (b.size / 2) * 1.06;
      keepWithin(b, half + 32, width - half - 32, half + 8, height - half - 56);
    }
    // the plate's flower stays in front: planted ones bounce off it, only a held one may pass over
    const [px, py] = plateCentre();
    const reach = plate.getBoundingClientRect().width * 0.48;
    for (const b of bodies) {
      const min = reach + b.r * 0.7;
      if (Math.hypot(b.x - px, b.y - py) >= min) {
        b.out = true;
        continue;
      }
      if (!b.held && b.out && keepOff(b, px, py, min)) pushed = true;
    }
    if (pushApart(bodies)) pushed = true;
    clearWords(bodies);
    for (const b of bodies) {
      if (b.turn && !turning(b)) {
        paint(b);
        continue;
      }
      swing(b);
      paint(b);
    }
    // the loop stops once all are still, so a still garden costs nothing
    const moving = pushed || bodies.some((b) => b.turn || !still(b));
    if (hero.isConnected && moving) requestAnimationFrame(step);
    else running = false;
  };
  const wake = () => {
    if (!running && bodies.length) {
      running = true;
      requestAnimationFrame(step);
    }
  };
  window.addEventListener('resize', wake);

  // held only while the button is down; any release or buttonless move lets go, so a flower never sticks
  const grab = (b: Body, e: PointerEvent) => {
    const [px, py] = local(e),
      ox = b.x - px,
      oy = b.y - py;
    b.el.classList.add('held');
    hero.classList.add('carrying');
    b.held = true;
    b.tx = b.x;
    b.ty = b.y;
    wake();
    const up = () => {
      if (!b.held) return;
      b.el.classList.remove('held');
      hero.classList.remove('carrying');
      b.held = false;
      window.removeEventListener('pointermove', move);
      ['pointerup', 'pointercancel', 'blur'].forEach((t) =>
        window.removeEventListener(t, up),
      );
      // let go over the plate, it slides off to the side
      const p = plate.getBoundingClientRect(),
        r = box();
      if (
        b.x > p.left - r.left &&
        b.x < p.right - r.left &&
        b.y > p.top - r.top &&
        b.y < p.bottom - r.top
      ) {
        b.vx = -22;
        b.vy = between(-6, 6);
      }
    };
    const move = (m: PointerEvent) => {
      if (!m.buttons) {
        up();
        return;
      }
      const [mx, my] = local(m);
      b.tx = mx + ox;
      b.ty = my + oy;
    };
    window.addEventListener('pointermove', move);
    ['pointerup', 'pointercancel', 'blur'].forEach((t) =>
      window.addEventListener(t, up),
    );
  };

  // a new flower, picture k, leaving the plate as `from`; planted by a click it glides to (x, y)
  const plant = (
    k: number,
    name: string,
    from: Turn,
    x?: number,
    y?: number,
  ) => {
    // each its own size, around half the plate's
    const plateWidth = plate.getBoundingClientRect().width;
    const size = plateWidth * 0.47 * between(0.7, 1.15);
    const [cx, cy] = plateCentre();
    const el = document.createElement('div');
    // in color as it leaves the plate, grey once landed
    el.className = 'garden-planted fresh';
    setTimeout(() => el.classList.remove('fresh'), calm ? 0 : 1600);
    el.style.width = `${size}px`;
    el.dataset.name = name;
    setBright(el, k);
    el.innerHTML = `<img src="${flowerSrc(k)}" alt="" draggable="false">`;
    hero.appendChild(el);
    const b: Body = {
      el,
      size,
      r: size * 0.42,
      x: cx,
      y: cy,
      tx: x ?? cx,
      ty: y ?? cy,
      vx: 0,
      vy: 0,
      a: from.angle,
      va: 0,
      rest: between(-12, 12),
      held: false,
      fly: x !== undefined,
      out: false,
      turn: null,
    };
    // a click on the plate's edge plants it just off the plate
    const reach = plateWidth * 0.48 + b.r * 0.7,
      dx = b.tx - cx,
      dy = b.ty - cy,
      d = Math.hypot(dx, dy);
    if (b.fly && d < reach) {
      const k = reach / (d || 1);
      b.tx = cx + (d ? dx : -1) * k;
      b.ty = cy + dy * k;
    }
    b.turn = calm ? null : windDown(from.angle, from.speed, b.rest);
    if (calm) {
      b.x = b.tx;
      b.y = b.ty;
      b.fly = false;
    }
    bodies.push(b);
    paint(b);
    wake();
    if (bodies.length > MOST) fadeOldest();
    // shrinks from the plate's size to its own; the css hover transition is off meanwhile, or it would lag and jump
    const pic = el.firstElementChild as HTMLElement;
    pic.style.transition = 'filter .7s ease';
    gsap.fromTo(
      pic,
      { scale: (from.scale * plateWidth) / size },
      {
        scale: 1,
        duration: calm ? 0 : 1.6,
        ease: 'sine.inOut',
        clearProps: 'transform,transition',
      },
    );
    el.addEventListener('pointerdown', (d) => {
      d.stopPropagation();
      whenDragged(d, (e) => grab(b, e));
    });
    // shown once its picture can draw, so nothing blinks
    const shown = (pic as HTMLImageElement).decode().catch(() => {});
    return { grab: (e: PointerEvent) => grab(b, e), shown };
  };

  // the oldest one not held shrinks away where it lies
  const fadeOldest = () => {
    const i = bodies.findIndex((o) => !o.held);
    if (i < 0) return;
    const [old] = bodies.splice(i, 1);
    old.el.classList.add('gone');
    const pic = old.el.firstElementChild as HTMLElement;
    // (the picture's css transition on transform would lag the shrink)
    pic.style.transition = 'none';
    gsap.to(pic, {
      scale: 0.5,
      opacity: 0,
      duration: calm ? 0 : 0.8,
      ease: 'power2.in',
      onComplete: () => old.el.remove(),
    });
  };

  // where the flowers are, or are on their way to
  const spots = () =>
    bodies.map((b): [number, number] => (b.fly ? [b.tx, b.ty] : [b.x, b.y]));

  // every flower flies off over the nearest edge, spinning; says how many went
  const clear = () => {
    const gone = bodies.splice(0);
    const [cx, cy] = plateCentre(),
      { width, height } = box(),
      far = Math.hypot(width, height);
    for (const b of gone) {
      b.el.classList.add('gone');
      if (calm) {
        b.el.remove();
        continue;
      }
      const ang = Math.atan2(b.y - cy, b.x - cx),
        delay = Math.random() * 0.12,
        spin = (Math.random() < 0.5 ? -1 : 1) * between(200, 360);
      const pic = b.el.firstElementChild as HTMLElement;
      // (the picture's css transition on transform would lag the spin)
      pic.style.transition = 'none';
      gsap.to(pic, { rotation: spin, duration: 1, delay, ease: 'power2.in' });
      gsap.fromTo(
        b.el,
        { translate: '0px 0px' },
        {
          translate: `${Math.cos(ang) * far}px ${Math.sin(ang) * far}px`,
          duration: 1,
          delay,
          ease: 'power2.in',
          onComplete: () => b.el.remove(),
        },
      );
    }
    return gone.length;
  };

  // how many lie there now (shown by the count)
  const lying = () => bodies.length;

  return { plant, spots, clear, lying };
}
