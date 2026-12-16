import { gsap } from 'gsap';

// a picture drifts after the pointer and springs back when it leaves; wide screens only
export const followPointer = (
  e: { clientX: number; clientY: number },
  area: Element,
  picture: Element,
) => {
  if (window.innerWidth < 768) return;
  const rect = area.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  gsap.to(picture, {
    x: x * Math.abs(x) * 25,
    y: y * Math.abs(y) * 25,
    duration: 0.6,
    ease: 'power3.out',
  });
};

export const letGo = (picture: Element) => {
  if (window.innerWidth < 768) return;
  gsap.to(picture, {
    x: 0,
    y: 0,
    duration: 0.8,
    ease: 'elastic.out(1, 0.4)',
  });
};
