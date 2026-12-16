import { useEffect } from 'react';

// while the drawer is open the page stays put, and trying to scroll closes the drawer
export const useDrawerLock = (
  isOpen: boolean,
  overlayRef: React.RefObject<HTMLDivElement | null>,
  close: () => void,
) => {
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!isOpen || !overlay) return;

    const page = [document.documentElement, document.body];
    page.forEach((el) => (el.style.overflow = 'hidden'));

    let startY = 0;
    const onTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (Math.abs(e.touches[0].clientY - startY) > 12) close();
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      close();
    };
    overlay.addEventListener('touchstart', onTouchStart, { passive: true });
    overlay.addEventListener('touchmove', onTouchMove, { passive: false });
    overlay.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      page.forEach((el) => (el.style.overflow = ''));
      overlay.removeEventListener('touchstart', onTouchStart);
      overlay.removeEventListener('touchmove', onTouchMove);
      overlay.removeEventListener('wheel', onWheel);
    };
  }, [isOpen, overlayRef, close]);
};
