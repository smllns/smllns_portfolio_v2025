import { gsap } from 'gsap';

// once the last row reaches 30%, the notes hurry away and the footer slides off
export const sendFeaturesAway = (
  lastRow: HTMLElement[],
  cardsWrapper: HTMLElement | null,
  footer: Element | null,
) => {
  gsap.to(cardsWrapper, {
    y: () => -window.innerHeight * 0.8,
    ease: 'power1.in',
    scrollTrigger: {
      trigger: lastRow[0],
      start: 'top 30%',
      end: 'top -10%',
      scrub: 1,
      invalidateOnRefresh: true,
    },
  });
  if (footer) {
    gsap.fromTo(
      footer,
      {
        x: 0,
      },
      {
        x: () => window.innerWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: lastRow[0],
          start: 'top 30%',
          end: 'top top',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      },
    );
  }
};
