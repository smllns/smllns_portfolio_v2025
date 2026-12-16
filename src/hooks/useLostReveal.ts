import gsap from 'gsap';
import { useEffect } from 'react';
import { OPENS_FROM_LEFT } from '@/helpers/reveal';

// the 404 page comes in like the contacts section: the small line, the letters of "Lost?", the text, then the rows
// (each [data-lost] waits hidden in app/globals.css)
export const useLostReveal = (pageRef: React.RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const q = gsap.utils.selector(page);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 })
        .set(q('h1'), { autoAlpha: 1 })
        .from(
          q('[data-lost-eyebrow]'),
          { y: 16, autoAlpha: 0, duration: 0.6 },
          0,
        )
        .from(
          q('h1 .jelly-letter'),
          {
            yPercent: 60,
            rotate: 12,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.05,
            clearProps: 'transform,translate,rotate,scale',
          },
          0.1,
        )
        .from(
          q('[data-lost-lead]'),
          { y: 16, autoAlpha: 0, duration: 0.7 },
          0.5,
        )
        .fromTo(
          q('[data-lost-row]'),
          { ...OPENS_FROM_LEFT.hidden, autoAlpha: 0 },
          {
            ...OPENS_FROM_LEFT.shown,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.09,
          },
          0.6,
        );
    });
    return () => mm.revert();
  }, [pageRef]);
};
