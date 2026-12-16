import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';
import { slideTechMapIn } from '@/helpers/project/slideTechMapIn';
import { liftTechMapAway } from '@/helpers/project/liftTechMapAway';
import { useTechMapCaption } from '@/hooks/useTechMapCaption';

gsap.registerPlugin(ScrollTrigger);

// the map slides in from the right after the title (part by part on phones), lifts away at the end
export function useTechMapAnimation(
  sectionRef: React.RefObject<HTMLDivElement | null>,
  captionRef: React.RefObject<HTMLDivElement | null>,
  activeIndex: number | null,
) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
        calm: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, calm } = context.conditions as {
          isDesktop: boolean;
          calm: boolean;
        };
        if (calm) return;

        slideTechMapIn(section, captionRef.current, isDesktop);
        liftTechMapAway(section, captionRef);
      },
    );

    return () => mm.revert();
  }, [sectionRef, captionRef]);

  return useTechMapCaption(captionRef, activeIndex);
}
