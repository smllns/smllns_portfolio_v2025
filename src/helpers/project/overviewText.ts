import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

// the Overview section's text moves with the scroll

// desktop: words light up one by one, then the text leaves upwards
export const moveOverviewTextOnDesktop = (
  container: HTMLElement,
  text: HTMLElement,
) => {
  const description = text.querySelector('[data-overview-words]');
  if (description) {
    const { words } = new SplitText(description, { type: 'words' });
    gsap.fromTo(
      words,
      { opacity: 0.15 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: {
          trigger: description,
          start: 'top bottom',
          endTrigger: container,
          end: 'bottom bottom',
          scrub: true,
        },
      },
    );
  }

  gsap.to(text, {
    y: '-50vh',
    ease: 'power1.in',
    scrollTrigger: {
      trigger: container,
      start: 'bottom 80%',
      end: 'bottom 50%',
      scrub: 1,
    },
  });
};

// phones: the text slides in from the side and back out the same way
export const moveOverviewTextOnPhone = (
  container: HTMLElement,
  text: HTMLElement,
) => {
  gsap.fromTo(
    text,
    { x: '100vw', opacity: 0 },
    {
      x: 0,
      opacity: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: container,
        start: 'top 30%',
        end: 'top 5%',
        scrub: 1,
      },
    },
  );

  gsap.fromTo(
    text,
    { x: 0, opacity: 1 },
    {
      x: '100vw',
      opacity: 0,
      ease: 'power2.out',
      immediateRender: false,
      scrollTrigger: {
        trigger: container,
        start: 'bottom 70%',
        end: 'bottom 50%',
        scrub: 1,
      },
    },
  );
};
