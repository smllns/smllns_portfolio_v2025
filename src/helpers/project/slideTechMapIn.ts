import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// the tech map slides in from the right: all at once on desktop, part by part on phones
export const slideTechMapIn = (
  section: HTMLElement,
  caption: HTMLElement | null,
  isDesktop: boolean,
) => {
  const q = gsap.utils.selector(section);

  // from just past the right edge, no fading
  const slideIn = (
    targets: gsap.TweenTarget,
    trigger: Element,
    start: string,
    end: string,
  ) =>
    gsap.fromTo(
      targets,
      { x: () => window.innerWidth },
      {
        x: 0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger,
          start,
          end,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      },
    );
  const parts = q('[data-tech-box], [data-tech-wire]');
  if (isDesktop) {
    // the heading settles at 'top 40%', the map follows right after
    slideIn(
      [...parts, caption?.parentElement].filter(Boolean),
      section,
      'top 40%',
      'top 15%',
    );
  } else {
    // phones: each part slides in whole once its top crosses 85%, so its words are never cut off
    const away = () => window.innerWidth;
    gsap.set(parts, { x: away });
    parts.forEach((part) => {
      const move = (x: number) =>
        gsap.to(part, {
          x,
          duration: 0.7,
          ease: 'power3.out',
          overwrite: true,
        });
      ScrollTrigger.create({
        trigger: part,
        start: 'top 85%',
        onEnter: () => move(0),
        onLeaveBack: () => move(away()),
      });
    });
  }
};
