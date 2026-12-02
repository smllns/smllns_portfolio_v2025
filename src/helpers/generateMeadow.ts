import { FlowerConfig } from '@/components/sections/HeroSection';
import { VARIANTS } from './generateFlowers';

const pick = () => VARIANTS[Math.floor(Math.random() * VARIANTS.length)];

// a meadow along the bottom edge for the 404 page
export function generateMeadow(): FlowerConfig[] {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const count = vw <= 768 ? 45 : 110;
  const flowers: FlowerConfig[] = [];

  for (let i = 0; i < count; i++) {
    const rise = Math.random() ** 2;
    const x = Math.random() * vw;
    flowers.push({
      id: i,
      variant: pick(),
      size: Math.round((1 - rise * 0.75) * (vw <= 768 ? 90 : 150)),
      x,
      y: vh - rise * vh * 0.32,
      delay: (x / vw) * 1.6 + Math.random() * 0.2,
    });
  }

  for (let i = 0; i < (vw <= 768 ? 5 : 10); ) {
    const x = Math.random() * vw;
    const y = Math.random() * vh * 0.55;
    // on a phone the text spans the screen, so strays keep above it
    if (y > vh * 0.15 && (vw <= 768 || Math.abs(x - vw / 2) < vw * 0.3))
      continue;
    flowers.push({
      id: count + i,
      variant: pick(),
      size: 24 + Math.round(Math.random() * 30),
      x,
      y,
      delay: 1.8 + i * 0.1,
    });
    i++;
  }

  // bigger ones behind
  return flowers.sort((a, b) => b.size - a.size);
}
