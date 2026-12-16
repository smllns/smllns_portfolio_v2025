import gsap from 'gsap';
import { useEffect } from 'react';
import { playWhenReached } from '@/helpers/reveal';

// text rises letter by letter as the footer comes into view
export const useFooterRise = (nameRef: React.RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const name = nameRef.current;
    if (!name) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap
        .timeline({ paused: true })
        .from(name.querySelectorAll('.jelly-letter'), {
          yPercent: 110,
          duration: 1,
          stagger: 0.07,
          ease: 'power4.out',
        });
      playWhenReached(name, tl, 'top bottom', 2);
    });
    return () => mm.revert();
  }, [nameRef]);
};
