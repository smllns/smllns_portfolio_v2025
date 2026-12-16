// the about section comes in piece by piece as it scrolls into view, and goes when scrolled back up
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useEffect } from 'react';
import { wobbler } from '@/helpers/garden/letters';
import {
  opensFromLeft,
  playWhenReached,
  slide,
  whenReached,
} from '@/helpers/reveal';

gsap.registerPlugin(SplitText);

export function useAboutReveal(
  sectionRef: React.RefObject<HTMLElement | null>,
  show: (on: boolean) => void,
) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const q = (s: string) => section.querySelectorAll<HTMLElement>(s);

    const mm = gsap.matchMedia();
    mm.add(
      {
        moving: '(prefers-reduced-motion: no-preference)',
        calm: '(prefers-reduced-motion: reduce)',
      },
      (c) => {
        const moving = !!c.conditions?.moving;
        const slot = q('[data-about-portrait]')[0];
        let undo = () => {};
        // each piece goes only when scrolled back up above it
        if (moving) {
          const hello = q('[data-about-hello]')[0];
          const words = new SplitText(hello, {
            type: 'words,chars',
            mask: 'words',
            charsClass: 'jelly-letter',
          });
          // under a mouse a letter wobbles and turns pink
          const onLetter = wobbler('.jelly-letter');
          hello.addEventListener('pointerover', onLetter);

          const eyebrow = slide(
            q('[data-about-eyebrow]'),
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1 },
            0.6,
          );
          const greeting = slide(
            words.words,
            { yPercent: 105 },
            { yPercent: 0 },
            0.9,
            0.08,
          );
          whenReached(hello, (on) => {
            eyebrow(on);
            greeting(on);
          });
          q('[data-about-fact]').forEach((el) =>
            playWhenReached(el, opensFromLeft(el)),
          );
          const rule = slide(
            q('[data-about-tag-rule]'),
            { scaleX: 0 },
            { scaleX: 1 },
            0.9,
          );
          const work = slide(
            q('[data-about-tag-words]'),
            { yPercent: 105 },
            { yPercent: 0, delay: 0.3 },
            0.8,
          );
          const whole = (e: Event) => {
            const on = (e as CustomEvent<boolean>).detail;
            rule(on);
            work(on);
          };
          slot.addEventListener('portrait-whole', whole);
          undo = () => {
            slot.removeEventListener('portrait-whole', whole);
            hello.removeEventListener('pointerover', onLetter);
          };
        }
        whenReached(slot, show, 'top 70%');
        return () => undo();
      },
    );

    return () => mm.revert();
  }, [sectionRef, show]);
}
