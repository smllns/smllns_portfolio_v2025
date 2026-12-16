// the tag at the cursor: fades in over things with something to say, pink over things to grab
import { useEffect } from 'react';
import { rollTo } from '@/helpers/rollText';

const HOVER_TEXT: Record<string, string> = {
  '.grabme': 'grab me',
  '.read': 'checkout my goodreads',
  '.watch': 'visit my letterboxd',
  '.livevers': 'see it in action',
  '.codelink': 'check out the code',
  '.learn': 'click to learn more',
  '.download': 'click to download',
};
const PINK = ['.grabme'];

export const useCursorHoverText = (
  labelRef: React.RefObject<HTMLDivElement | null> | null
) => {
  useEffect(() => {
    const label = labelRef?.current;
    const slot = label?.querySelector<HTMLElement>('.who');
    if (!label || !slot) return;

    const over = (e: PointerEvent) => {
      const el = e.target as HTMLElement;
      const selector = Object.keys(HOVER_TEXT).find((s) => el.closest(s));
      if (!selector) {
        label.classList.remove('on');
        return;
      }
      rollTo(slot, HOVER_TEXT[selector]);
      label.classList.toggle('named', PINK.includes(selector));
      label.classList.add('on');
    };
    const away = (e: PointerEvent) => {
      if (!e.relatedTarget) label.classList.remove('on');
    };

    window.addEventListener('pointerover', over);
    document.addEventListener('pointerout', away);
    return () => {
      window.removeEventListener('pointerover', over);
      document.removeEventListener('pointerout', away);
    };
  }, [labelRef]);
};
