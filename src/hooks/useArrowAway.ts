import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

// the arrow on the first screen rises and fades once the about section starts to come in
export const useArrowAway = (
  arrowRef: React.RefObject<HTMLElement | null>,
  next: string,
) => {
  useEffect(() => {
    const arrow = arrowRef.current;
    const words = document.querySelector(next);
    if (!arrow || !words) return;
    const mm = gsap.matchMedia();
    mm.add(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
      () => {
        gsap.to(arrow, {
          y: () => -window.innerHeight * 0.25,
          autoAlpha: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: words,
            start: 'top 88%',
            end: 'top 20%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      },
    );
    return () => mm.revert();
  }, [arrowRef, next]);
};
