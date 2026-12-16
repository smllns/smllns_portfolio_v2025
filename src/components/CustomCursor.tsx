'use client';

import { useRef, useState, useEffect } from 'react';
import { useCursorPhysics } from '@/hooks/useCursorPhysics';
import { useCursorHoverText } from '@/hooks/useCursorHoverText';
import { useCursorState } from '@/hooks/useCursorState';

// custom cursor: a dot and a trailing ring, inverted so they show on any background; not on touch screens
export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const followRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)');
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // hide the system pointer while this one is on
  useEffect(() => {
    document.documentElement.classList.toggle('dot-cursor', !isMobile);
    return () => document.documentElement.classList.remove('dot-cursor');
  }, [isMobile]);

  useCursorPhysics(dotRef, ringRef, followRef);
  useCursorHoverText(isMobile ? null : labelRef);
  useCursorState(cursorRef);

  if (isMobile) return null;

  return (
    // one plain wrapper (so the blend still reaches the page) keeps hydration in step
    <div>
      {/* hidden until the pointer first moves, so it never sits in the top left corner */}
      <div ref={cursorRef} className='cursor is-away pointer-events-none fixed inset-0 z-9999 select-none'>
        <div ref={ringRef} className='cursor-ring' />
        <div ref={dotRef} className='cursor-dot' />
      </div>
      <div ref={followRef} className='pointer-events-none fixed left-0 top-0 z-9999'>
        <div ref={labelRef} className='tag-pill absolute left-[22px] top-[22px]'>
          <span className='who' />
        </div>
      </div>
    </div>
  );
}
