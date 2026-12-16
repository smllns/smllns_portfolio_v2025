// what the cursor ring shows: bigger over things to press or grab, tighter while pressed
import { useEffect } from 'react';
const PRESSABLE =
  'a, button, [role="button"], .grabme, .read, .watch, .about-slot, .livevers, .codelink, .learn, .garden-plate img, .garden-planted, .garden-name .hero-c, .jelly-letter';
const CARRIED = '.garden-planted.held, .grabme.held';

export const useCursorState = (cursorRef: React.RefObject<HTMLDivElement | null>) => {
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    const over = (e: PointerEvent) => {
      const el = e.target as HTMLElement;
      cursor.classList.toggle('is-over', !!el.closest(PRESSABLE));
      cursor.classList.toggle('is-carrying', !!document.querySelector(CARRIED));
    };
    // wait a frame, so the garden has taken the flower
    const down = () => {
      cursor.classList.add('is-down');
      requestAnimationFrame(() => cursor.classList.toggle('is-carrying', !!document.querySelector(CARRIED)));
    };
    const up = () => cursor.classList.remove('is-down', 'is-carrying');
    const out = (e: PointerEvent) => {
      if (!e.relatedTarget) cursor.classList.add('is-away');
    };
    const back = () => cursor.classList.remove('is-away');
    // show the cursor on the first move
    window.addEventListener('pointermove', back, { once: true });
    window.addEventListener('pointerover', over);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.addEventListener('pointerout', out);
    document.addEventListener('pointerover', back);
    return () => {
      window.removeEventListener('pointerover', over);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('pointerout', out);
      document.removeEventListener('pointerover', back);
      window.removeEventListener('pointermove', back);
    };
  }, [cursorRef]);
};
