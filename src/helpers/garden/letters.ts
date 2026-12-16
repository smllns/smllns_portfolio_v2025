// the home page words grow in letter by letter from small pink buds
import gsap from 'gsap';

const ACCENT = '#ff6fb5';

export const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// seconds, or 0 with reduced motion
export const dur = (s: number) => (reduced() ? 0 : s);

// wraps each letter (or word) in a span
export function split(el: HTMLElement, words = false) {
  el.innerHTML = (el.textContent ?? '')
    .trim()
    .split(/\s+/)
    .map((w) =>
      words
        ? `<span class="hero-c">${w}</span>`
        : `<span class="hero-w">${[...w].map((c) => `<span class="hero-c">${c}</span>`).join('')}</span>`,
    )
    .join(' ');
  return [...el.querySelectorAll<HTMLElement>('.hero-c')];
}

// the bud's pink and blur, cleared after so the letter's own color comes back
function tint(c: HTMLElement, sharp: number, total: number, delay: number) {
  gsap.set(c, { color: ACCENT, filter: 'blur(5px)' });
  gsap
    .timeline({
      delay: dur(delay),
      onComplete: () => void gsap.set(c, { clearProps: 'color,filter' }),
    })
    .to(c, {
      filter: 'blur(0px)',
      duration: dur(total * sharp),
      ease: 'sine.inOut',
    })
    .to(c, {
      color: getComputedStyle(c.parentElement ?? c).color,
      duration: dur(total * (1 - sharp)),
      ease: 'sine.inOut',
    });
}

export function budOpen(c: HTMLElement, delay: number) {
  tint(c, 0.7, 1.1, delay);
  gsap.set(c, { opacity: 0, scale: 0.15, rotation: -45 });
  return gsap.to(c, {
    delay: dur(delay),
    ease: 'sine.inOut',
    keyframes: [
      { opacity: 1, scale: 0.35, rotation: -20, duration: dur(0.44) },
      { scale: 1.12, rotation: 4, duration: dur(0.33) },
      { scale: 1, rotation: 0, duration: dur(0.33) },
    ],
  });
}

// letters fly out of the flower's edge as buds, land and open (centre and radius in viewport pixels)
export function flingName(
  chars: HTMLElement[],
  [cx, cy]: [number, number],
  radius: number,
) {
  chars.forEach((c, i) => {
    const r = c.getBoundingClientRect();
    const a = (i * 53 * Math.PI) / 180;
    const sx = cx + Math.cos(a) * radius - (r.left + r.width / 2);
    const sy = cy + Math.sin(a) * radius - (r.top + r.height / 2);
    const delay = 0.5 + i * 0.075;
    tint(c, 0.82, 1.5, delay);
    gsap.set(c, { opacity: 0, x: sx, y: sy, scale: 0.15 });
    gsap.to(c, {
      delay: dur(delay),
      ease: 'sine.inOut',
      keyframes: [
        {
          opacity: 1,
          x: sx * 0.45,
          y: sy * 0.45 - 140,
          scale: 0.3,
          duration: dur(0.6),
        },
        { x: 0, y: 0, duration: dur(0.33) },
        { scale: 1.15, rotation: 4, duration: dur(0.3) },
        { scale: 1, rotation: 0, duration: dur(0.27) },
      ],
    });
  });
  // when the last one has opened, in seconds
  return 0.5 + chars.length * 0.075 + 1.5;
}

// jelly wobble for the letter under the pointer
const jelly = (c: HTMLElement) =>
  gsap.to(c, {
    keyframes: [
      { scaleX: 1.25, scaleY: 0.8, duration: 0.16 },
      { scaleX: 0.85, scaleY: 1.18, duration: 0.16 },
      { scaleX: 1.08, scaleY: 0.94, duration: 0.15 },
      { scaleX: 1, scaleY: 1, duration: 0.18 },
    ],
    ease: 'sine.out',
  });

// pointerover handler: the letter under a mouse wobbles, not again mid-wobble
export function wobbler(
  selector: string,
  allowed: (e: PointerEvent) => boolean = () => true,
) {
  const wobbles = new WeakMap<Element, gsap.core.Tween>();
  return (e: PointerEvent) => {
    const c = (e.target as HTMLElement).closest<HTMLElement>(selector);
    if (
      !c ||
      e.pointerType !== 'mouse' ||
      !allowed(e) ||
      wobbles.get(c)?.isActive()
    )
      return;
    wobbles.set(c, jelly(c));
  };
}
