// what portrait is made of: flower sprites, and a flower for each grid point of the photo, thinning out towards the edges
import { FLOWERS, flowerSrc } from '@/lib/flowers';
import { loadImage } from '../images';
import { between, randomIndex } from '../random';

// grid step (in the 200px the photo is read at) and sprite size
const STEP = 2.4;
const READ = 200;
const PIC = 40;
// steps from grey to color
export const SHADES = 6;

// a flower's sprites, from grey to full color
export type Sprite = HTMLCanvasElement[];

export interface Dot {
  // home, position, speed, photo lightness, angle, spin, kind and cursor glow
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  v: number;
  a: number;
  va: number;
  k: number;
  hot: number;
  tint: number;
  delay: number;
  from: [number, number];
  back: number;
}

const canvas = (size: number) => {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  return c;
};

// grey made by hand, since Safari doesn't draw canvas filters
const greyed = (colour: HTMLCanvasElement) => {
  const grey = canvas(PIC);
  const g = grey.getContext('2d')!;
  g.drawImage(colour, 0, 0);
  const px = g.getImageData(0, 0, PIC, PIC);
  const d = px.data;
  for (let i = 0; i < d.length; i += 4) {
    const l = Math.min(
      255,
      (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) * 1.2,
    );
    d[i] = d[i + 1] = d[i + 2] = l;
  }
  g.putImageData(px, 0, 0);
  return grey;
};

export const loadSprites = () =>
  Promise.all(
    FLOWERS.map(async (_, k) => {
      const im = await loadImage(flowerSrc(k, true));
      const colour = canvas(PIC);
      colour.getContext('2d')!.drawImage(im, 0, 0, PIC, PIC);
      const grey = greyed(colour);
      return Array.from({ length: SHADES }, (_, i) => {
        const c = canvas(PIC);
        const x = c.getContext('2d')!;
        x.drawImage(grey, 0, 0);
        x.globalAlpha = i / (SHADES - 1);
        x.drawImage(colour, 0, 0);
        return c;
      });
    }),
  );

// the photo's pixels, read small
export const readPhoto = async (src: string) => {
  const c = canvas(READ);
  const ctx = c.getContext('2d')!;
  ctx.drawImage(await loadImage(src), 0, 0, READ, READ);
  return ctx.getImageData(0, 0, READ, READ).data;
};

// whole in the middle, thinning out further out
const kept = (x: number, y: number) => {
  const d = Math.hypot(x - 0.5, y - 0.5);
  return d < 0.3 || (d < 0.5 && Math.random() < Math.pow((0.5 - d) / 0.2, 1.6));
};

// a flower on each kept, not too dark grid point, starting in the bud; further ones start later
export function makeDots(photo: Uint8ClampedArray, kinds: number) {
  const dots: Dot[] = [];
  const row = (STEP * Math.sqrt(3)) / 2;
  for (let j = 0, y = 0; y < READ; j++, y += row)
    for (let x = ((j % 2) * STEP) / 2; x < READ; x += STEP) {
      const hx = x / READ;
      const hy = y / READ;
      if (!kept(hx, hy)) continue;
      const i = (Math.floor(y) * READ + Math.floor(x)) * 4;
      const v = Math.pow(
        (photo[i] * 0.3 + photo[i + 1] * 0.59 + photo[i + 2] * 0.11) / 255,
        1.5,
      );
      if (v < 0.04) continue;
      const at = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * 0.05;
      const from: [number, number] = [
        0.5 + Math.cos(at) * r,
        0.5 + Math.sin(at) * r,
      ];
      dots.push({
        hx,
        hy,
        x: from[0],
        y: from[1],
        vx: 0,
        vy: 0,
        v,
        a: Math.random() * Math.PI * 2,
        va: between(-0.008, 0.008),
        k: randomIndex(kinds),
        hot: 0,
        tint: 1,
        delay:
          300 + Math.hypot(hx - 0.5, hy - 0.5) * 1400 + Math.random() * 300,
        from,
        back: between(0.2, 0.4),
      });
    }
  return dots;
}
