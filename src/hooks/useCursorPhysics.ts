// the cursor: the dot sits on the pointer, the ring and its label glide after it
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { keepIn } from '@/helpers/keepIn';

export const useCursorPhysics = (
  dotRef: React.RefObject<HTMLDivElement | null>,
  ringRef: React.RefObject<HTMLDivElement | null>,
  labelRef: React.RefObject<HTMLDivElement | null>
) => {
  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    const target = { x: window.innerWidth / 2, y: -100 };
    const pos = { ...target };
    gsap.set([dot, ring, label], { xPercent: -50, yPercent: -50, x: target.x, y: target.y, force3D: true });
    const dotX = gsap.quickSetter(dot, 'x', 'px');
    const dotY = gsap.quickSetter(dot, 'y', 'px');
    const ringX = gsap.quickSetter(ring, 'x', 'px');
    const ringY = gsap.quickSetter(ring, 'y', 'px');
    const labelX = gsap.quickSetter(label, 'x', 'px');
    const labelY = gsap.quickSetter(label, 'y', 'px');
    // the tag's offset and size, updated as its words change
    const tag = label.firstElementChild as HTMLElement | null;
    const box = { x: 0, y: 0, w: 0, h: 0 };
    const measure = new ResizeObserver(() => {
      if (tag) Object.assign(box, { x: tag.offsetLeft, y: tag.offsetTop, w: tag.offsetWidth, h: tag.offsetHeight });
    });
    if (tag) measure.observe(tag);

    // start the ring on the pointer, not off screen
    let first = true;
    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (first) Object.assign(pos, target);
      first = false;
      dotX(target.x);
      dotY(target.y);
    };

    // the same glide at any frame rate
    const ticker = (_time: number, deltaMs: number) => {
      const k = 1 - Math.exp(-deltaMs / 1000 * 11);
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      ringX(pos.x);
      ringY(pos.y);
      const { clientWidth, clientHeight } = document.documentElement;
      labelX(keepIn(pos.x + box.x, box.w, clientWidth) - box.x);
      labelY(keepIn(pos.y + box.y, box.h, clientHeight) - box.y);
    };

    window.addEventListener('pointermove', move, { passive: true });
    gsap.ticker.add(ticker);
    return () => {
      gsap.ticker.remove(ticker);
      measure.disconnect();
      window.removeEventListener('pointermove', move);
    };
  }, [dotRef, ringRef, labelRef]);
};
