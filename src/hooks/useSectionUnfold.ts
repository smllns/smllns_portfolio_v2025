import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

// how a section opens over the previous one: as a card with round top corners, or a dome rising from the bottom
const SHAPES: Record<
  string,
  [string, string | ((el: HTMLElement) => string), string]
> = {
  card: [
    'inset(0% 3% 0% 3% round 32px 32px 0px 0px)',
    'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
    'none',
  ],
  dome: [
    'circle(0px at 50% 50vh)',
    (el) =>
      `circle(${Math.hypot(el.offsetWidth / 2, Math.max(el.offsetHeight - window.innerHeight / 2, window.innerHeight / 2))}px at 50% 50vh)`,
    'power1.in',
  ],
};

// a section that opens out over the previous one as it scrolls in
export const useSectionUnfold = (
  sectionRef: React.RefObject<HTMLElement | null>,
  shape: 'card' | 'dome' = 'card',
) => {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const [from, to, ease] = SHAPES[shape];
      gsap.fromTo(
        section,
        { clipPath: from },
        {
          clipPath: typeof to === 'function' ? () => to(section) : to,
          ease,
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    });
    return () => mm.revert();
  }, [sectionRef, shape]);
};
