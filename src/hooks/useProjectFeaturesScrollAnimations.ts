import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';
import { groupCardsIntoRows } from '@/helpers/project/groupCardsIntoRows';
import { revealFeatureRow } from '@/helpers/project/revealFeatureRow';
import { sendFeaturesAway } from '@/helpers/project/sendFeaturesAway';

gsap.registerPlugin(ScrollTrigger);

// the Features section: dark background, heading, then cards row by row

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

      mm.add(
        {
          desktop: '(min-width: 1024px)',
          tablet: '(min-width: 640px) and (max-width: 1023px)',
          mobile: '(max-width: 639px)',
        },
        () => {
          const rows = groupCardsIntoRows(cards);

          rows.forEach((row, rowIndex) => {
            revealFeatureRow(section, row, rowIndex);
            if (rowIndex === rows.length - 1) {
              sendFeaturesAway(row, cards[0].parentElement, footer);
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
