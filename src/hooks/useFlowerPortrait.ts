// sets up flower portrait in the about section; show/hide calls made before its pictures load are kept
import { useCallback, useEffect, useRef } from 'react';
import { flowerPortrait } from '@/helpers/about/flowerPortrait';
import { loadSprites, makeDots, readPhoto } from '@/helpers/about/portraitDots';

export function useFlowerPortrait(
  sectionRef: React.RefObject<HTMLElement | null>,
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  slotRef: React.RefObject<HTMLElement | null>,
  photo: string,
) {
  const portraitRef = useRef<ReturnType<typeof flowerPortrait> | null>(null);
  const wanted = useRef(false);
  const show = useCallback((on: boolean) => {
    wanted.current = on;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    portraitRef.current?.show(on, calm);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const cv = canvasRef.current;
    const slot = slotRef.current;
    if (!section || !cv || !slot) return;
    let gone = false;
    let undo = () => {};

    Promise.all([loadSprites(), readPhoto(photo)]).then(([sprites, px]) => {
      if (gone) return;
      const dots = makeDots(px, sprites.length);
      const portrait = flowerPortrait(cv, slot, dots, sprites);
      portraitRef.current = portrait;
      if (wanted.current) show(true);
      const seen = new IntersectionObserver(([e]) =>
        portrait.run(e.isIntersecting),
      );
      seen.observe(section);
      const sized = new ResizeObserver(portrait.resize);
      sized.observe(section);
      undo = () => {
        seen.disconnect();
        sized.disconnect();
        portrait.destroy();
        portraitRef.current = null;
      };
    });

    return () => {
      gone = true;
      undo();
    };
  }, [sectionRef, canvasRef, slotRef, photo, show]);

  return show;
}
