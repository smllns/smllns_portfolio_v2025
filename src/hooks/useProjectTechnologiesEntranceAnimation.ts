import gsap from 'gsap';
import { useEffect } from 'react';

export const useProjectTechnologiesEntranceAnimation = (
  sectionRef: React.RefObject<HTMLDivElement | null>,
  overlayRef: React.RefObject<HTMLDivElement | null>,
  h1Ref: React.RefObject<HTMLElement | null>,
  pRef: React.RefObject<HTMLElement | null>,
) => {
  useEffect(() => {
    const section = sectionRef.current;
    const overlay = overlayRef.current;
    const h1 = h1Ref.current;
    const p = pRef.current;

    if (!section || !overlay || !h1 || !p) return;

    // Main entrance timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 60%',
        end: 'top 30%',
        scrub: 1,
      },
    });

    // Overlay slide in
    tl.to(overlay, { x: 0, ease: 'power2.out' });

    // Title and note slide in from opposite sides together with the dark background, and settle a little before it does
    const text = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 60%',
        end: 'top 40%',
        scrub: 1,
      },
    });
    text.fromTo(h1, { xPercent: -200 }, { xPercent: 0 });
    text.fromTo(p, { xPercent: 200 }, { xPercent: 0 }, '<');

    return () => {
      tl.kill();
      text.kill();
    };
  }, [sectionRef, overlayRef, h1Ref, pRef]);
};
