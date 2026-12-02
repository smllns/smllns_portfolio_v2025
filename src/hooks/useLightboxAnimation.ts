import { gsap } from 'gsap';
import { useEffect } from 'react';

// lightbox in and out: the dark backdrop fades, the picture rises and grows into place
export const useLightboxAnimation = (
  isOpen: boolean,
  overlayRef: React.RefObject<HTMLDivElement | null>,
  frameRef: React.RefObject<HTMLDivElement | null>,
  onClosed: () => void,
) => {
  useEffect(() => {
    const overlay = overlayRef.current;
    const frame = frameRef.current;
    if (!overlay || !frame) return;

    if (isOpen) {
      gsap.fromTo(
        overlay,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' },
      );
      gsap.fromTo(
        frame,
        { y: 40, scale: 0.94, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'power3.out' },
      );
    } else {
      gsap
        .timeline({ onComplete: onClosed })
        .to(frame, {
          y: 30,
          scale: 0.96,
          opacity: 0,
          duration: 0.35,
          ease: 'power3.in',
        })
        .to(overlay, { opacity: 0, duration: 0.35, ease: 'power2.in' }, '<');
    }

    return () => {
      gsap.killTweensOf([overlay, frame]);
    };
  }, [isOpen, overlayRef, frameRef, onClosed]);
};
