import { gsap } from 'gsap';
import { useEffect } from 'react';

// the drawer slides up while the page dims behind it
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
      // start below the screen, so the sheet never flashes in place
      gsap.set(drawer, { yPercent: 100 });
      gsap.set([overlay, drawer], {
        visibility: 'visible',
        pointerEvents: 'auto',
      });

      // two frames, so the start position is painted first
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
