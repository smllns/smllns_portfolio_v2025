// A #rrggbb colour's red, green and blue, 0 to 255
export const channels = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// Near-black or near-white, whichever reads better on the given background
const luminance = (hex: string) => {
  const [r, g, b] = channels(hex).map((value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: number, b: number) =>
  (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

const DARK = '#171717';
const LIGHT = '#f5f5f5';

export const readableInk = (background: string) => {
  const bg = luminance(background);
  return contrast(bg, luminance(DARK)) >= contrast(bg, luminance(LIGHT))
    ? DARK
    : LIGHT;
};

// The colour itself where it already reads on near-black, or a lighter mix
// of it with white that just does, for large type (3:1)
export const inkOnDark = (color: string) => {
  const bg = luminance(DARK);
  for (let mix = 0; mix <= 1; mix += 0.05) {
    const hex =
      '#' +
      channels(color)
        .map((c) =>
          Math.round(c + (255 - c) * mix)
            .toString(16)
            .padStart(2, '0'),
        )
        .join('');
    if (contrast(luminance(hex), bg) >= 3) return hex;
  }
  return LIGHT;
};
