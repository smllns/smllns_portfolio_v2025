import { gsap } from 'gsap';

// the Overview section's pictures fly in and out with the scroll

type Flight = {
  start: string;
  end: string;
  xs: [string, string, string];
  ys: [string, string, string];
  scale: number;
  ease: string;
};

// all pictures move together, each to its place, straightening out
const fly = (
  container: HTMLElement,
  images: HTMLElement[],
  { start, end, xs, ys, scale, ease }: Flight,
) => {
  const tl = gsap.timeline({
    scrollTrigger: { trigger: container, start, end, scrub: 1 },
  });

  images.forEach((img, i) => {
    tl.to(
      img,
      {
        x: xs[Math.min(i, 2)],
        y: ys[Math.min(i, 2)],
        rotation: 0,
        scale,
        opacity: 1,
        ease,
      },
      0,
    );
  });
};

export const flyOverviewImagesOnDesktop = (
  container: HTMLElement,
  images: HTMLElement[],
) => {
  fly(container, images, {
    start: 'top 80%',
    end: 'top 10%',
    xs: ['45vw', '20vw', '0vw'],
    ys: ['-20vh', '-10vh', '20vh'],
    scale: 1,
    ease: 'power2.out',
  });
  fly(container, images, {
    start: 'bottom 90%',
    end: 'bottom 40%',
    xs: ['-100vw', '-80vw', '-60vw'],
    ys: ['-22vh', '-10vh', '20vh'],
    scale: 0.2,
    ease: 'power2.in',
  });
};

export const flyOverviewImagesOnPhone = (
  container: HTMLElement,
  images: HTMLElement[],
) => {
  fly(container, images, {
    start: 'top 85%',
    end: 'top 20%',
    xs: ['0vw', '-25vw', '-50vw'],
    ys: ['-7vh', '4vh', '20vh'],
    scale: 0.9,
    ease: 'power2.out',
  });
  fly(container, images, {
    start: 'bottom 95%',
    end: 'bottom 50%',
    xs: ['-90vw', '-100vw', '-120vw'],
    ys: ['-7vh', '4vh', '20vh'],
    scale: 0.3,
    ease: 'power2.in',
  });
};
