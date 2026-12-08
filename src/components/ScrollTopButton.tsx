'use client';
import React, { useEffect, useRef, useState } from 'react';
import ArrowIcon from './ArrowIcon';
import { readableInk } from '@/helpers/readableInk';

// how far down the page, in screens, before the button shows
const SHOW_AFTER = 0.8;
// how long the page can rest before the button steps away
const HIDE_AFTER_MS = 2000;

// A round button in the page's colour, bottom right, that takes the page back to the top.
const ScrollTopButton = ({ color }: { color: string }) => {
  const [shown, setShown] = useState(false);
  const held = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const restLater = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (!held.current) setShown(false);
    }, HIDE_AFTER_MS);
  };

  useEffect(() => {
    // phones scroll the body, desktops the window
    const onScroll = () => {
      const down =
        (window.scrollY || document.body.scrollTop) >
        window.innerHeight * SHOW_AFTER;
      setShown(down);
      if (down) restLater();
    };
    window.addEventListener('scroll', onScroll, {
      capture: true,
      passive: true,
    });
    return () => {
      window.removeEventListener('scroll', onScroll, { capture: true });
      clearTimeout(timer.current);
    };
  }, []);

  const hold = (on: boolean) => {
    held.current = on;
    if (!on) restLater();
  };

  const toTop = () => {
    if (document.body.scrollTop > 0)
      document.body.scrollTo({ top: 0, behavior: 'smooth' });
    else if (window.lenis) window.lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={toTop}
      onPointerEnter={() => hold(true)}
      onPointerLeave={() => hold(false)}
      onFocus={() => hold(true)}
      onBlur={() => hold(false)}
      aria-label='Back to top'
      tabIndex={shown ? 0 : -1}
      style={{ backgroundColor: color, color: readableInk(color) }}
      // on desktop, hovering lifts it a little and nudges the arrow up
      className={`group fixed bottom-[max(20px,env(safe-area-inset-bottom))] right-[max(20px,env(safe-area-inset-right))] z-40 grid size-11 cursor-pointer place-items-center rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.2)] motion-safe:transition-[opacity,translate,scale,box-shadow] motion-safe:duration-300 hover:scale-110 hover:shadow-[0_12px_28px_rgba(0,0,0,0.28)] sm:bottom-8 sm:right-8 sm:size-12 ${
        shown ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <span className='motion-safe:transition-transform motion-safe:duration-300 group-hover:-translate-y-0.5'>
        <ArrowIcon className='-rotate-90' />
      </span>
    </button>
  );
};

export default ScrollTopButton;
