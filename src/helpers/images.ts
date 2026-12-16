// load pictures, or load and decode them so they draw without a hitch

export const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((done, fail) => {
    const im = new Image();
    im.onload = () => done(im);
    im.onerror = fail;
    im.src = src;
  });

// never fails: if it can't decode ahead, it's just drawn when it comes
export const decodeImage = (src: string) => {
  const im = new Image();
  im.src = src;
  return im.decode().catch(() => {});
};
