import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

type ProjectFeaturesAnimationProps = {
  sectionRef: React.RefObject<HTMLDivElement | null>;
};

export function useProjectFeaturesScrollAnimations({
  sectionRef,
}: ProjectFeaturesAnimationProps) {
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const heading = section.querySelector('[data-heading-eyebrow]');
      const title = section.querySelector('[data-heading-title]');
      const description = section.querySelector('[data-heading-note]');
      const footer = section.querySelector('[data-features-footer]');

      const cards = gsap.utils.toArray<HTMLElement>(
        '[data-feature-card]',
        section,
      );

      // Background transition — unchanged.
      gsap.to(section, {
        backgroundColor: '#f5f5f5',
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 35%',
          end: 'top 30%',
          scrub: 1,
        },
      });

      // Header In — heading from the left, description from the right.
      const headerTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 25%',
          end: 'top 15%',
          scrub: 1,
        },
      });

      if (heading && title) {
        headerTimeline
          .fromTo(
            heading,
            { x: -200, opacity: 0 },
            { x: 0, opacity: 1, ease: 'power2.out' },
          )
          .fromTo(
            title,
            { x: -200, opacity: 0 },
            { x: 0, opacity: 1, ease: 'power2.out' },
            '-=0.7',
          );
      }

      if (description) {
        headerTimeline.fromTo(
          description,
          { x: 200, opacity: 0 },
          { x: 0, opacity: 1, ease: 'power2.out' },
          0,
        );
      }

      // Cards — reveal each row independently.
      mm.add(
        {
          desktop: '(min-width: 1024px)',
          tablet: '(min-width: 640px) and (max-width: 1023px)',
          mobile: '(max-width: 639px)',
        },
        () => {
          // Sort cards by their vertical position.
          const sortedCards = [...cards].sort(
            (a, b) =>
              a.getBoundingClientRect().top - b.getBoundingClientRect().top,
          );

          // Group cards into rows.
          const rows: HTMLElement[][] = [];

          sortedCards.forEach((card) => {
            const top = card.getBoundingClientRect().top;
            const currentRow = rows[rows.length - 1];

            if (
              !currentRow ||
              Math.abs(currentRow[0].getBoundingClientRect().top - top) > 10
            ) {
              rows.push([card]);
            } else {
              currentRow.push(card);
            }
          });

          rows.forEach((row, rowIndex) => {
            const getStartPosition = () => {
              const rowHeight = Math.max(
                ...row.map((card) => card.offsetHeight),
              );

              const visiblePosition = window.innerHeight - rowHeight * 0.25;

              return `top ${visiblePosition}px`;
            };

            // The notes rise into place with a slight tilt that settles. Once
            // the row has scrolled off the top they're quietly put away, so on
            // the way back up they come down into place from above; scrolled
            // back above the section, they sink away below.
            const tilt = (i: number) => (i % 2 ? 3 : -3);
            gsap.set(row, { y: 60, opacity: 0, rotation: tilt });

            const show = (fromY: number) => {
              row.forEach((card, i) => {
                if (gsap.getProperty(card, 'opacity') === 0) {
                  gsap.set(card, { y: fromY, rotation: tilt(i) });
                }
              });
              gsap.to(row, {
                y: 0,
                opacity: 1,
                rotation: 0,
                duration: 1,
                stagger: 0.12,
                ease: 'power3.out',
                overwrite: true,
              });
            };
            const hide = (toY: number, duration = 0.6) =>
              gsap.to(row, {
                y: toY,
                opacity: 0,
                duration,
                stagger: duration && 0.08,
                ease: 'power2.in',
                overwrite: true,
              });

            ScrollTrigger.create({
              ...(rowIndex === 0
                ? { trigger: section, start: 'top 15%', endTrigger: row[0] }
                : { trigger: row[0], start: getStartPosition }),
              end: 'bottom top',
              onEnter: () => show(60),
              onLeave: () => hide(-60, 0),
              onEnterBack: () => show(-60),
              onLeaveBack: () => hide(60),
            });

            // Once the last row reaches 30% the notes still on screen hurry up
            // and away, faster than the page, and the footer slides off to the side
            if (rowIndex !== rows.length - 1) return;
            gsap.to(cards[0].parentElement, {
              y: () => -window.innerHeight * 0.8,
              ease: 'power1.in',
              scrollTrigger: {
                trigger: row[0],
                start: 'top 30%',
                end: 'top -10%',
                scrub: 1,
                invalidateOnRefresh: true,
              },
            });
            if (footer) {
              gsap.fromTo(
                footer,
                {
                  x: 0,
                },
                {
                  x: () => window.innerWidth,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: row[0],
                    start: 'top 30%',
                    end: 'top top',
                    scrub: 1,
                    invalidateOnRefresh: true,
                  },
                },
              );
            }
          });
        },
      );
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [sectionRef]);
}
