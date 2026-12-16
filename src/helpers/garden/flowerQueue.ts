// which flower comes next on the plate: rounds of all of them, like kinds apart; the first is given
import { spacedRound } from './flowerOrder';

export function flowerQueue(first: number) {
  const seen = [first];
  let round = spacedRound(seen).filter((j) => j !== first);
  // the next m, lining up another round when short
  const upcoming = (m: number) => {
    while (round.length < m)
      round = [...round, ...spacedRound([...seen, ...round])];
    return round.slice(0, m);
  };
  return {
    upcoming,
    next() {
      upcoming(3);
      const j = round.shift()!;
      seen.push(j);
      return j;
    },
  };
}
