import { gsap } from 'gsap';

// Animation used in Behind the build section
export const clearBehindOnLeave = (section: HTMLElement) => {
  const q = gsap.utils.selector(section);
  const [lastImage] = q('[data-behind-image]').slice(-1);
  const [lastText] = q('[data-behind-text]').slice(-1);
  gsap
    .timeline({
      scrollTrigger: {
        // the pin's spacer, so call this after the section is pinned
        trigger: section.parentElement,
        start: 'bottom 95%',
        end: 'bottom 58%',
        scrub: 1,
      },
    })
    .to(q('header'), { y: -60, opacity: 0, ease: 'power2.in' })
    .fromTo(
      lastImage,
      { clipPath: 'inset(0% 0% 0% 0% round 16px)' },
      {
        clipPath: 'inset(0% 100% 0% 0% round 16px)',
        ease: 'power1.inOut',
        immediateRender: false,
      },
      0,
    )
    .fromTo(
      lastText,
      { clipPath: 'inset(0% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 100%)',
        ease: 'power1.inOut',
        immediateRender: false,
      },
      0,
    )
    .to(
      q('[data-behind-line]'),
      { scaleX: 0, transformOrigin: '50% 50%', ease: 'power2.in' },
      0,
    );
};
