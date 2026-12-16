// all the hero's words in order (times in seconds), and the flower's name under the plate
import gsap from 'gsap';
import { rollTo } from '../rollText';
import { budOpen, dur, flingName, split } from './letters';

// splits the words into letters once, so they wait hidden
export function prepareWords(hero: HTMLElement) {
  hero.querySelectorAll<HTMLElement>('[data-letters]').forEach((el) => {
    split(el, el.dataset.letters === 'words');
    el.classList.add('split');
  });
}

const letters = (
  hero: HTMLElement,
  selector: string,
  delay: number,
  gap: number,
) =>
  hero
    .querySelectorAll<HTMLElement>(`${selector} .hero-c`)
    .forEach((c, i) => budOpen(c, delay + i * gap));

export function growWords(hero: HTMLElement, plate: HTMLElement) {
  letters(hero, '.garden-eyebrow', 0, 0.022);
  letters(hero, '.garden-role', 0.2, 0.034);
  const p = plate.getBoundingClientRect();
  const end = flingName(
    [...hero.querySelectorAll<HTMLElement>('.garden-name .hero-c')],
    [p.left + p.width / 2, p.top + p.height / 2],
    p.width * 0.4,
  );
  hero.querySelector('.garden-tag')?.classList.add('on');
  letters(hero, '.garden-tag i', 0.7, 0.03);
  letters(hero, '.garden-count b', 0.5, 0.12);
  letters(hero, '.garden-count span', 0.7, 0.03);
  letters(hero, '.garden-hint', end - 0.3, 0.07);
  deskNote(hero, end);
  // when the name is up, in seconds
  return end;
}

// a stroke drawing itself, its dash offset tweened by hand: GSAP on the css property jumps to the end
const draw = (path: SVGPathElement, seconds: number, ease: string) => {
  const at = { left: 1.05 };
  return gsap.to(at, {
    left: 0,
    duration: dur(seconds),
    ease,
    onUpdate: () => void (path.style.strokeDashoffset = String(at.left)),
  });
};

// the note by the orchid: its words appear, then its arrow draws in pink and turns white
function deskNote(hero: HTMLElement, start: number) {
  const pink = getComputedStyle(hero).getPropertyValue('--accent').trim();
  for (const part of ['long', 'short']) {
    letters(hero, `.garden-desk .${part}`, start, 0.07);
    const drawn =
      start +
      hero.querySelectorAll(`.garden-desk span.${part} .hero-c`).length * 0.07 +
      0.4;
    const svg = hero.querySelector<SVGElement>(`.garden-desk svg.${part}`);
    const [curve, head] = svg?.querySelectorAll('path') ?? [];
    if (!svg || !curve || !head) continue;
    // (its own color read before the pink goes on)
    const ink = getComputedStyle(svg).color;
    gsap
      .timeline({ delay: dur(drawn) })
      .fromTo(
        svg,
        { opacity: 0, color: pink },
        { opacity: 1, duration: dur(0.3) },
      )
      .add(draw(curve, 1.3, 'sine.inOut'), 0)
      .add(draw(head, 0.5, 'sine.out'), dur(1.15))
      .to(svg, {
        color: ink,
        duration: dur(0.9),
        ease: 'sine.inOut',
        clearProps: 'color',
      });
  }
}

// grows in the first time, rolls over after
export function nameOnTag(
  hero: HTMLElement,
  name: string,
  first: boolean,
  delay = 0.45,
) {
  const s = hero.querySelector<HTMLElement>('.garden-flower-name');
  if (!s) return;
  if (!first) {
    rollTo(s, name);
    return;
  }
  s.textContent = name;
  split(s).forEach((c, i) => budOpen(c, delay + i * 0.022));
}
