// planted flowers fade where they cover the words (.under, in garden.css); word boxes are measured now and then
export const WORDS =
  '.garden-left .hero-w, .garden-tag, .garden-count, .garden-acts button';
const PAD = 10;

interface Spot {
  el: HTMLElement;
  x: number;
  y: number;
  size: number;
  held: boolean;
}

export function wordsAbove(hero: HTMLElement) {
  let boxes: [number, number, number, number][] = [];
  let measured = 0;
  return (spots: Spot[]) => {
    const now = performance.now();
    if (now - measured > 500) {
      const h = hero.getBoundingClientRect();
      boxes = [...hero.querySelectorAll(WORDS)].map((el) => {
        const r = el.getBoundingClientRect();
        return [
          r.left - h.left - PAD,
          r.top - h.top - PAD,
          r.right - h.left + PAD,
          r.bottom - h.top + PAD,
        ];
      });
      measured = now;
    }
    for (const s of spots) {
      // any touch of the flower's circle with a word box fades it
      const radius = s.size * 0.46;
      const hit =
        !s.held &&
        boxes.some(([l, t, r, b]) => {
          const dx = s.x - Math.max(l, Math.min(s.x, r));
          const dy = s.y - Math.max(t, Math.min(s.y, b));
          return dx * dx + dy * dy < radius * radius;
        });
      s.el.classList.toggle('under', hit);
    }
  };
}
