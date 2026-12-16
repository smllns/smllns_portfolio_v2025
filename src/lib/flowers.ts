import type { CSSProperties } from 'react';

// the photo flowers in public/flowers. kind keeps similar ones apart on the plate; brightness is a manual tweak

interface FlowerInfo {
  name: string;
  kind: string;
  brightness: number;
}

const flower = (name: string, kind: string, brightness = 1): FlowerInfo => ({
  name,
  kind,
  brightness,
});

export const FLOWERS: FlowerInfo[] = [
  flower('Almond blossom', 'blossom', 1.1),
  flower('Blue water lily', 'waterlily', 0.9),
  flower('Water lily', 'waterlily', 1.1),
  flower('Oxeye daisy', 'daisy', 1.1),
  flower('Hibiscus', 'hibiscus', 1.1),
  flower('Silver daisy', 'daisy'),
  flower('Star lotus', 'waterlily'),
  flower('Japanese anemone', 'anemone'),
  flower('Pompon dahlia', 'dahlia'),
  flower('Gerbera', 'daisy'),
  flower('Dahlia', 'dahlia', 0.9),
  flower('Café dahlia', 'dahlia'),
  flower('Geranium', 'geranium'),
  flower('Zinnia', 'zinnia', 0.9),
  flower('Cape daisy', 'daisy'),
  flower('Pink cape daisy', 'daisy'),
  flower('White lotus', 'waterlily', 1.1),
  flower('Golden daisy', 'daisy', 1.1),
  flower('Moth orchid', 'orchid'),
  flower('Pink orchid', 'orchid'),
  flower('Apple blossom', 'blossom', 1.1),
  flower('Pink water lily', 'waterlily'),
  flower('Rain lily', 'lily', 0.8),
  flower('Wild rose', 'rose'),
  flower('Pale orchid', 'orchid'),
  flower('Wood anemone', 'anemone', 1.1),
  flower('Orange lily', 'lily', 1.1),
  flower('Garden rose', 'rose'),
  flower('Chrysanthemum', 'dahlia', 0.9),
  flower('Aster', 'aster', 0.9),
  flower('Periwinkle', 'periwinkle'),
  flower('Sunflower', 'daisy', 1.1),
  flower('Star water lily', 'waterlily', 1.1),
  flower('Painted rose', 'rose', 0.9),
  flower('Pink dahlia', 'dahlia'),
  flower('Pink chicory', 'aster', 1.1),
  flower('Sunset dahlia', 'dahlia', 0.9),
  flower('Coral dahlia', 'dahlia', 0.9),
  flower('Scarlet dahlia', 'dahlia', 0.9),
  flower('Curly zinnia', 'zinnia', 0.9),
  flower('Yellow zinnia', 'zinnia', 1.1),
  flower('Bicolour dahlia', 'dahlia', 0.9),
  flower('Pink zinnia', 'zinnia', 0.9),
  flower('Spider mum', 'aster', 0.9),
];

// full image, or a 480px copy for small flowers
export const flowerSrc = (i: number, small = false) =>
  `/flowers/${small ? 'small/' : ''}${String(i + 1).padStart(2, '0')}.webp`;

// the brightness tweak as a css variable
export const brightStyle = (i: number) =>
  ({ '--bright': FLOWERS[i].brightness }) as CSSProperties;

// the same for a DOM element (css variables need setProperty)
export const setBright = (el: HTMLElement, i: number) =>
  el.style.setProperty('--bright', String(FLOWERS[i].brightness));

// the LEGO orchid from my desk, always the first flower on the plate
export const DESK_ORCHID = FLOWERS.findIndex((f) => f.name === 'Moth orchid');
