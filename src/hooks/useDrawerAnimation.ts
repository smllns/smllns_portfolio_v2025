import { gsap } from 'gsap';
import { useEffect } from 'react';

// The sheet slides up from below the screen while the page dims behind it, and slides back down to close. With reduced motion it simply appears
export const useDrawerAnimation = (
  isDrawerOpen: boolean,
  isMounted: boolean,
  overlayRef: React.RefObject<HTMLDivElement | null>,
  drawerRef: React.RefObject<HTMLDivElement | null>,
) => {
  useEffect(() => {
    if (!overlayRef.current || !drawerRef.current || !isMounted) return;

    const overlay = overlayRef.current;
    const drawer = drawerRef.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const time = (seconds: number) => (calm ? 0 : seconds);

    if (isDrawerOpen) {
      // Ensure visibility before animation
      gsap.set([overlay, drawer], {
        visibility: 'visible',
        pointerEvents: 'auto',
      });

      // Double RAF for smooth start after mount
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          gsap.to(overlay, {
            opacity: 1,
            duration: time(0.3),
            ease: 'power2.out',
          });
          gsap.fromTo(
            drawer,
            { yPercent: 100 },
            { yPercent: 0, duration: time(0.45), ease: 'power3.out' },
          );
        });
      });
    } else {
      // Animate out, then hide
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set([overlay, drawer], {
            visibility: 'hidden',
            pointerEvents: 'none',
          });
        },
      });

      tl.to(drawer, {
        yPercent: 100,
        duration: time(0.35),
        ease: 'power3.in',
      }).to(
        overlay,
        { opacity: 0, duration: time(0.35), ease: 'power2.in' },
        '<',
      );
    }

    return () => {
      gsap.killTweensOf([overlay, drawer]);
    };
  }, [isDrawerOpen, isMounted, overlayRef, drawerRef]);
};
