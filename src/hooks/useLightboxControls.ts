import { useEffect } from 'react';

const SCROLL_KEYS = [
  ' ',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  'ArrowUp',
  'ArrowDown',
];

// while the lightbox is open: Esc closes it, arrows go through the pictures, and the page under it doesn't scroll
export const useLightboxControls = (
  isOpen: boolean,
  onClose: () => void,
  step: (by: number) => void,
) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      if (SCROLL_KEYS.includes(e.key)) e.preventDefault();
    };
    const stop = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
    };
    const options = { capture: true, passive: false };
    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', stop, options);
    window.addEventListener('touchmove', stop, options);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', stop, options);
      window.removeEventListener('touchmove', stop, options);
    };
  }, [isOpen, onClose, step]);
};
