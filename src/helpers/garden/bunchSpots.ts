// spots for a bunch of flowers: each the emptiest left, away from the words and the plate
import { WORDS } from './wordsAbove';
import { randomIndex } from '../random';

type Point = [number, number];

export function bunchSpots(
  hero: HTMLElement,
  plate: HTMLElement,
  taken: Point[],
): Point[] {
  const h = hero.getBoundingClientRect();
  const local = (el: Element) => {
    const r = el.getBoundingClientRect();
    return [r.left - h.left, r.top - h.top, r.right - h.left, r.bottom - h.top];
  };
  const keepOff = [...hero.querySelectorAll(WORDS)].map(local);
  keepOff.push(local(plate));
  // a planted flower is about half the plate wide; keep its middle that far from the edges
  const size = plate.getBoundingClientRect().width * 0.47;
  const near = size / 4;
  const [left, top] = [size / 2 + 32, size / 2 + 8];
  const [width, height] = [h.width - 2 * left, h.height - top - size / 2 - 56];

  const picked: Point[] = [];
  for (let i = 5 + randomIndex(3); i > 0; i--) {
    let best: Point = [left, top];
    let bestScore = -1;
    for (let c = 0; c < 80; c++) {
      const x = left + Math.random() * width;
      const y = top + Math.random() * height;
      const crowded = keepOff.some(
        ([l, t, r, b]) =>
          x > l - near && x < r + near && y > t - near && y < b + near,
      );
      const room = Math.min(
        h.width,
        ...[...taken, ...picked].map(([sx, sy]) => Math.hypot(sx - x, sy - y)),
      );
      const score = room * (crowded ? 0.3 : 1) + Math.random() * size * 0.1;
      if (score > bestScore) {
        bestScore = score;
        best = [x, y];
      }
    }
    picked.push(best);
  }
  return picked;
}
