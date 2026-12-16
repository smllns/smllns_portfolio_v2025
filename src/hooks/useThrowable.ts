// a flower to pick up and throw about its screen, moving like the planted ones in the hero (helpers/garden/flowerBodies).
// It can lie under the text: a press anywhere on it picks it up, whatever is on top
import { useEffect } from 'react';
import {
  keepWithin,
  Round,
  still,
  swing,
  travel,
} from '@/helpers/garden/flowerBodies';
import { whenDragged } from '@/helpers/garden/touchDrag';

// place: where it starts, given its screen and its size
export function useThrowable(
  ref: React.RefObject<HTMLElement | null>,
  place: (screen: HTMLElement, size: number) => [number, number],
) {
  useEffect(() => {
    const el = ref.current;
    const screen = el?.parentElement;
    if (!el || !screen) return;
    const b: Round = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      r: 0,
      a: 0,
      va: 0,
      rest: 0,
      held: false,
      tx: 0,
      ty: 0,
      fly: false,
    };
    let size = 0;
    let running = false;
    let alive = true;

    const local = (e: PointerEvent): [number, number] => {
      const r = screen.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    // most of it stays on screen
    const keepOn = () => {
      const half = size / 2;
      keepWithin(
        b,
        half * 0.6,
        screen.clientWidth - half * 0.6,
        half * 0.6,
        screen.clientHeight - half * 0.7,
      );
    };
    const step = () => {
      travel(b);
      keepOn();
      swing(b);
      const half = size / 2;
      el.style.transform = `translate(${b.x - half}px, ${b.y - half}px) rotate(${b.a}deg)`;
      if (alive && !still(b)) requestAnimationFrame(step);
      else running = false;
    };
    const wake = () => {
      if (running) return;
      running = true;
      requestAnimationFrame(step);
    };

    // a press within its round picks it up, and the click that ends the throw doesn't reach a link underneath
    const grab = (e: PointerEvent) => {
      const [px, py] = local(e);
      const ox = b.x - px;
      const oy = b.y - py;
      b.held = true;
      b.tx = b.x;
      b.ty = b.y;
      el.classList.add('held');
      wake();
      const move = (m: PointerEvent) => {
        const [mx, my] = local(m);
        b.tx = mx + ox;
        b.ty = my + oy;
      };
      const up = () => {
        b.held = false;
        el.classList.remove('held');
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    };
    let pressed = false;
    const onDown = (e: PointerEvent) => {
      const [px, py] = local(e);
      pressed = Math.hypot(px - b.x, py - b.y) < b.r;
      if (!pressed) return;
      e.preventDefault();
      whenDragged(e, grab);
    };
    const onClick = (e: MouseEvent) => {
      if (!pressed) return;
      pressed = false;
      e.preventDefault();
      e.stopPropagation();
    };

    const settle = () => {
      size = el.offsetWidth;
      b.r = size * 0.4;
    };
    const resized = () => {
      settle();
      wake();
    };
    // placed once its picture and the fonts are in, so the text it starts beside doesn't move under it
    Promise.all([
      document.fonts.ready,
      (el as HTMLImageElement).decode?.().catch(() => {}),
    ]).then(() => {
      if (!alive) return;
      settle();
      [b.x, b.y] = place(screen, size);
      keepOn();
      el.style.transform = `translate(${b.x - size / 2}px, ${b.y - size / 2}px)`;
      el.classList.add('grow-in');
      el.style.visibility = 'visible';
    });

    screen.addEventListener('pointerdown', onDown, true);
    screen.addEventListener('click', onClick, true);
    window.addEventListener('resize', resized);
    return () => {
      alive = false;
      screen.removeEventListener('pointerdown', onDown, true);
      screen.removeEventListener('click', onClick, true);
      window.removeEventListener('resize', resized);
    };
  }, [ref, place]);
}
