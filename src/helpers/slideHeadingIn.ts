import { gsap } from 'gsap';

// A section heading slides in from the left and its note from the right
export const slideHeadingIn = (
  section: HTMLElement,
  start: string,
  end: string,
) => {
  const q = gsap.utils.selector(section);
  const heading = gsap
    .timeline({ scrollTrigger: { trigger: section, start, end, scrub: 1 } })
    .fromTo(
      q('[data-heading-eyebrow], [data-heading-title]'),
      { x: -200, opacity: 0 },
      { x: 0, opacity: 1, ease: 'power2.out', stagger: 0.1 },
    );
  const note = q('[data-heading-note]');
  if (note.length)
    heading.fromTo(
      note,
      { x: 200, opacity: 0 },
      { x: 0, opacity: 1, ease: 'power2.out' },
      0,
    );
};
