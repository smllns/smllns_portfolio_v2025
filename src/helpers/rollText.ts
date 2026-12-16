// text that rolls over like a counter; a change mid-roll waits, then rolls straight to the latest text
import gsap from 'gsap';
import { dur } from './garden/letters';

const boxes = new WeakMap<HTMLElement, HTMLElement>();
// the latest text to roll to while a roll runs
const waiting = new WeakMap<HTMLElement, { text: string; gapAfter: number }>();

const word = (text: string) => {
  const w = document.createElement('span');
  w.className = 'roll-word';
  w.textContent = text;
  return w;
};

// sets the text; gapAfter is a right margin kept while there's text
export function rollTo(el: HTMLElement, text: string, gapAfter = 0) {
  if (waiting.has(el)) {
    waiting.set(el, { text, gapAfter });
    return;
  }
  roll(el, text, gapAfter, 0.55);
}

function roll(
  el: HTMLElement,
  text: string,
  gapAfter: number,
  seconds: number,
) {
  let box = boxes.get(el);
  if (!box || box.parentElement !== el) {
    // first time (or text set elsewhere): move what's shown into the window
    box = document.createElement('span');
    box.className = 'roll-box';
    const was = el.textContent ?? '';
    el.replaceChildren(box);
    boxes.set(el, box);
    if (was) box.appendChild(word(was));
  }
  const current = box.lastElementChild;
  if ((current?.textContent ?? '') === text) return;

  const margin = text ? gapAfter : 0;
  // nothing shown yet: just show it
  if (!current) {
    box.appendChild(word(text));
    gsap.set(box, { marginRight: margin });
    return;
  }
  const from = box.offsetWidth;
  const next = box.appendChild(word(text));
  const to = text ? next.offsetWidth : 0;
  const motion = { duration: dur(seconds), ease: 'power3.inOut' };
  // busy until done; keeps the latest change meanwhile
  waiting.set(el, { text, gapAfter });
  gsap.fromTo(
    box,
    { width: from },
    {
      width: to,
      marginRight: margin,
      ...motion,
      overwrite: true,
      onComplete: () => {
        gsap.set(box, { clearProps: 'width' });
        const then = waiting.get(el)!;
        waiting.delete(el);
        if (then.text !== text) roll(el, then.text, then.gapAfter, 0.35);
      },
    },
  );
  box
    .querySelectorAll<HTMLElement>('.roll-word:not(:last-child)')
    .forEach((w) => {
      gsap.to(w, { yPercent: -130, ...motion, onComplete: () => w.remove() });
    });
  gsap.fromTo(next, { yPercent: 130 }, { yPercent: 0, ...motion });
}
