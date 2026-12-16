import gsap from 'gsap';
import { useEffect } from 'react';
import { OPENS_FROM_LEFT, playWhenReached } from '@/helpers/reveal';

// the contacts section comes in: card first, then the CV and the text, then the links
export const useContactsReveal = (
  sectionRef: React.RefObject<HTMLElement | null>,
) => {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const q = gsap.utils.selector(section);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: 'power3.out' } })
        .from(q('[data-reveal-card]'), {
          scale: 0.2,
          rotate: -24,
          opacity: 0,
          duration: 1,
          ease: 'back.out(1.4)',
        })
        .from(
          q('[data-reveal-sheet]'),
          {
            x: () => window.innerWidth * 0.6,
            rotate: 6,
            opacity: 0,
            duration: 1.2,
          },
          0.7,
        )
        .from(
          q('[data-reveal-stamp]'),
          { scale: 0, duration: 0.7, ease: 'back.out(2.2)' },
          1.6,
        )
        .from(
          q('[data-reveal-eyebrow]'),
          { y: 16, opacity: 0, duration: 0.6 },
          0.7,
        )
        .from(
          q('[data-reveal-hello] .jelly-letter'),
          {
            yPercent: 60,
            rotate: 12,
            opacity: 0,
            duration: 0.7,
            stagger: 0.03,
          },
          0.8,
        )
        .from(
          q('[data-reveal-lead]'),
          { y: 16, opacity: 0, duration: 0.7 },
          1.2,
        )
        .fromTo(
          q('[data-reveal-row]'),
          OPENS_FROM_LEFT.hidden,
          { ...OPENS_FROM_LEFT.shown, duration: 0.8, stagger: 0.09 },
          1.3,
        );
      playWhenReached(section, tl, 'top 35%');
    });
    return () => mm.revert();
  }, [sectionRef]);
};
