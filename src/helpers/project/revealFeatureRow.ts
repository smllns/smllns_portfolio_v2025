import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// a row of feature cards comes in as it scrolls into view
export const revealFeatureRow = (
  section: HTMLElement,
  row: HTMLElement[],
  rowIndex: number,
) => {
  const getStartPosition = () => {
    const rowHeight = Math.max(...row.map((card) => card.offsetHeight));

    const visiblePosition = window.innerHeight - rowHeight * 0.25;

    return `top ${visiblePosition}px`;
  };

  // cards rise in with a tilt; scrolling back up they come from above, or sink away below
  const tilt = (i: number) => (i % 2 ? 3 : -3);
  gsap.set(row, { y: 60, opacity: 0, rotation: tilt });

  const show = (fromY: number) => {
    row.forEach((card, i) => {
      if (gsap.getProperty(card, 'opacity') === 0) {
        gsap.set(card, { y: fromY, rotation: tilt(i) });
      }
    });
    gsap.to(row, {
      y: 0,
      opacity: 1,
      rotation: 0,
      duration: 1,
      stagger: 0.12,
      ease: 'power3.out',
      overwrite: true,
    });
  };
  const hide = (toY: number, duration = 0.6) =>
    gsap.to(row, {
      y: toY,
      opacity: 0,
      duration,
      stagger: duration && 0.08,
      ease: 'power2.in',
      overwrite: true,
    });

  ScrollTrigger.create({
    ...(rowIndex === 0
      ? { trigger: section, start: 'top 15%', endTrigger: row[0] }
      : { trigger: row[0], start: getStartPosition }),
    end: 'bottom top',
    onEnter: () => show(60),
    onLeave: () => hide(-60, 0),
    onEnterBack: () => show(-60),
    onLeaveBack: () => hide(60),
  });
};
