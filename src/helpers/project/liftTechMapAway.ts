import { gsap } from 'gsap';

// at the end of the Technologies section the map lifts away and the caption sinks
export const liftTechMapAway = (
  section: HTMLElement,
  captionRef: React.RefObject<HTMLDivElement | null>,
) => {
  const q = gsap.utils.selector(section);

  // the wrappers move, so the slide-in isn't touched
  gsap.fromTo(
    q('[data-tech-leave]'),
    { y: 0 },
    {
      y: () => -window.innerHeight,
      ease: 'power2.in',
      immediateRender: false,
      scrollTrigger: {
        trigger: section,
        start: 'bottom 80%',
        end: 'bottom 50%',
        scrub: true,
        invalidateOnRefresh: true,
      },
    },
  );

  const topIn = (box: HTMLElement) => {
    let top = 0;
    let el = captionRef.current as HTMLElement | null;
    while (el && el !== box) {
      top += el.offsetTop;
      el = el.offsetParent as HTMLElement | null;
    }
    return top;
  };

  // the caption sinks out of sight and the line above shrinks to its middle
  gsap
    .timeline({
      scrollTrigger: {
        trigger: section,
        start: 'bottom 85%',
        end: 'bottom 45%',
        scrub: 1,
        invalidateOnRefresh: true,
      },
    })
    .fromTo(
      captionRef.current?.children ?? [],
      { y: 0 },
      {
        // past the section's bottom edge, which hides them
        y: () => section.offsetHeight - topIn(section) + 40,
        duration: 0.25,
        ease: 'power2.in',
        immediateRender: false,
      },
    )
    .fromTo(
      q('[data-tech-line]'),
      { scaleX: 1 },
      {
        scaleX: 0,
        transformOrigin: '50% 50%',
        ease: 'power2.in',
        immediateRender: false,
      },
      0,
    );
};
