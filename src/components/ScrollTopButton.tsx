'use client';
import React, { useEffect, useRef, useState } from 'react';
import RoundArrowButton from './RoundArrowButton';
import { scrollToTop } from '@/helpers/scrollPage';

// how far down the page, in screens, before the button shows
const SHOW_AFTER = 0.8;
// how long the page can rest before the button steps away
const HIDE_AFTER_MS = 2000;

// round back-to-top button, bottom right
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

  return (
    <RoundArrowButton
      direction='up'
      color={color}
      shown={shown}
      onClick={scrollToTop}
      onPointerEnter={() => hold(true)}
      onPointerLeave={() => hold(false)}
      onFocus={() => hold(true)}
      onBlur={() => hold(false)}
      aria-label='Back to top'
      className='fixed bottom-[max(20px,env(safe-area-inset-bottom))] right-[max(20px,env(safe-area-inset-right))] z-40 sm:bottom-8 sm:right-8'
    />
  );
};

export default ScrollTopButton;
