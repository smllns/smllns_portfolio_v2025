import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useMemo, useRef } from 'react';
import { opensFromLeft, playWhenReached } from '@/helpers/reveal';

gsap.registerPlugin(ScrollTrigger);

// gentle: rows ease in over a longer scroll (the home page list), one by one on a phone
export const useProjectMoreAnimation = (
  sectionRef: React.RefObject<HTMLDivElement | null>,
  listRef: React.RefObject<HTMLDivElement | null>,
  peekRef: React.RefObject<HTMLDivElement | null>,
  gentle = false,
) => {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const q = gsap.utils.selector(section);

    const mm = gsap.matchMedia();
    mm.add(
      {
        moving: '(prefers-reduced-motion: no-preference)',
        wide: '(min-width: 1024px)',
      },
      (context) => {
        const { moving, wide } = context.conditions as {
          moving: boolean;
          wide: boolean;
        };
        if (!moving) return;
        // starts hidden under the section above
        const [header] = q('header') as HTMLElement[];
        gsap.fromTo(
          header,
          { y: () => -(header.offsetTop + header.offsetHeight) },
          {
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 50%',
              end: 'top 30%',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );

        const rows = q('[data-more-row]');
        // on a phone each row opens from the left once reached, like the about facts
        if (gentle && !wide) {
          const listLine = listRef.current?.querySelector(
            ':scope > [data-more-line]',
          );
          rows.forEach((row, i) => {
            const tl = opensFromLeft(row);
            if (i === 0 && listLine)
              tl.fromTo(
                listLine,
                { scaleX: 0 },
                { scaleX: 1, duration: 0.6 },
                0,
              );
            playWhenReached(row, tl);
          });
          return;
        }

        // the words slide in from the right
        const timeline = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: section,
            start: 'top 55%',
            end: gentle ? 'top top' : 'top 10%',
            scrub: gentle ? 1.5 : 1,
            invalidateOnRefresh: true,
          },
        });
        const grow = (line: Element | null, at: number) =>
          timeline.fromTo(
            line,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.5 },
            at,
          );
        grow(
          listRef.current?.querySelector(':scope > [data-more-line]') ?? null,
          0,
        );
        rows.forEach((row, i) => {
          const at = 0.15 + i * 0.25;
          timeline.fromTo(
            row.querySelectorAll(':scope > [data-more-words]'),
            { x: () => window.innerWidth },
            { x: 0, duration: 0.6, ...(gentle && { ease: 'power3.out' }) },
            at,
          );
          grow(row.querySelector('[data-more-line]'), at + 0.1);
        });
        // the picture beside the list rises in with the first rows
        const stage = q('[data-more-stage]');
        if (stage.length)
          timeline.fromTo(
            stage,
            { autoAlpha: 0, y: 80 },
            { autoAlpha: 1, y: 0, duration: 0.7 },
            0,
          );
      },
    );
    gsap.set(listRef.current, { visibility: 'visible' });

    return () => mm.revert();
  }, [sectionRef, listRef, gentle]);

  // the picture stays a little right of the pointer, inside the list
  const shown = useRef(false);
  return useMemo(
    () => ({
      follow: (e: React.PointerEvent) => {
        const list = listRef.current;
        const peek = peekRef.current;
        if (!list || !peek || e.pointerType !== 'mouse') return;
        const box = list.getBoundingClientRect();
        const x = Math.min(
          e.clientX - box.left + 40,
          box.width - peek.offsetWidth,
        );
        const y = e.clientY - box.top - peek.offsetHeight / 2;
        if (!shown.current) {
          shown.current = true;
          gsap.set(peek, { x, y, rotate: -3 });
          gsap.fromTo(
            peek,
            { autoAlpha: 0, scale: 0.85 },
            { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power3.out' },
          );
          return;
        }
        gsap.to(peek, { x, y, duration: 0.4, ease: 'power3.out' });
      },
      hide: () => {
        shown.current = false;
        if (!peekRef.current) return;
        gsap.to(peekRef.current, {
          autoAlpha: 0,
          scale: 0.9,
          duration: 0.25,
          ease: 'power2.in',
          overwrite: 'auto',
        });
      },
    }),
    [listRef, peekRef],
  );
};
