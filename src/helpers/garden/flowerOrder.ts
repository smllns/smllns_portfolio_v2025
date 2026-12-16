import { FLOWERS } from '@/lib/flowers';
import { randomIndex } from '../random';

// a random order of all flowers with like kinds kept apart; `before` is what was just shown
export function spacedRound(before: number[]): number[] {
  const left = FLOWERS.map((_, i) => i);
  const out: number[] = [];
  const last: Record<string, number> = {};
  before.forEach((j, i) => {
    last[FLOWERS[j].kind] = i - before.length;
  });

  while (left.length) {
    const at = out.length;
    const count: Record<string, number> = {};
    left.forEach((i) => {
      count[FLOWERS[i].kind] = (count[FLOWERS[i].kind] || 0) + 1;
    });
    const score = (kind: string) =>
      Math.min(5, at - (last[kind] ?? -99)) * 10 +
      count[kind] * 3 +
      Math.random() * 3;
    const kind = Object.keys(count).reduce((a, b) =>
      score(b) > score(a) ? b : a
    );
    const options = left.filter((i) => FLOWERS[i].kind === kind);
    const pick = options[randomIndex(options.length)];
    out.push(pick);
    left.splice(left.indexOf(pick), 1);
    last[kind] = at;
  }
  return out;
}
