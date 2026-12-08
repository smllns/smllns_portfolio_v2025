import { channels } from './readableInk';

// Six soft, quiet shades around a colour's hue for the feature notes
const hue = (hex: string) => {
  const [r, g, b] = channels(hex);
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  if (!d) return 0;
  const h =
    max === r ? (g - b) / d + 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60) % 360;
};

const SHADES = [
  { turn: 0, s: 38, l: 86 },
  { turn: 14, s: 28, l: 90 },
  { turn: -12, s: 34, l: 83 },
  { turn: 24, s: 30, l: 88 },
  { turn: -20, s: 26, l: 91 },
  { turn: 8, s: 40, l: 84 },
];

export const noteShades = (color: string) => {
  const h = hue(color);
  return SHADES.map(
    ({ turn, s, l }) => `hsl(${Math.round(h + turn + 360) % 360} ${s}% ${l}%)`,
  );
};

// Three clearer shades for titles on the dark tech map
export const titleTints = (color: string) => {
  const h = hue(color);
  return [-30, 0, 30].map(
    (turn) => `hsl(${Math.round(h + turn + 360) % 360} 65% 74%)`,
  );
};
