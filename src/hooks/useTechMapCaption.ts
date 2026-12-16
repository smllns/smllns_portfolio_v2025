import { gsap } from 'gsap';
import { useEffect, useState } from 'react';

// the tech map caption: returns the index of the tool shown now
export function useTechMapCaption(
  captionRef: React.RefObject<HTMLDivElement | null>,
  activeIndex: number | null,
) {
  // the old caption leaves before the new one comes in, so the text never jumps
  const [shownIndex, setShownIndex] = useState(activeIndex);

  useEffect(() => {
    const caption = captionRef.current;
    if (!caption || activeIndex === shownIndex) return;
    if (shownIndex === null || activeIndex === null) {
      setShownIndex(activeIndex);
      return;
    }
    const out = gsap.to(caption.children, {
      y: -14,
      opacity: 0,
      duration: 0.18,
      stagger: 0.04,
      ease: 'power2.in',
      overwrite: 'auto',
      onComplete: () => setShownIndex(activeIndex),
    });
    return () => {
      out.kill();
    };
  }, [captionRef, activeIndex, shownIndex]);

  useEffect(() => {
    const caption = captionRef.current;
    if (!caption || shownIndex === null) return;
    gsap.fromTo(
      caption.children,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        stagger: 0.06,
        ease: 'power3.out',
        overwrite: 'auto',
      },
    );
  }, [captionRef, shownIndex]);

  return shownIndex;
}
