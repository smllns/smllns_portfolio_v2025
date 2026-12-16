// keeps a pointer tag in view, sliding along the edge `margin` away from both ends
export const keepIn = (start: number, size: number, limit: number, margin = 12) =>
  Math.max(margin, Math.min(start, limit - margin - size));
