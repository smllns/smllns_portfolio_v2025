import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// animation for the Behind the build section on phones
export const revealStoryOnPhone = (story: HTMLElement) => {
  const image = story.querySelector('[data-behind-image]');
  const text = story.querySelector('[data-behind-text]');
  if (!image || !text) return;

  const reveal = gsap
    .timeline({ paused: true })
    .fromTo(
      image,
      { clipPath: 'inset(0% 100% 0% 0% round 16px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 16px)', ease: 'power1.inOut' },
    )
    .fromTo(
      image.querySelectorAll('img'),
      { scale: 1.15 },
      { scale: 1, ease: 'power1.out' },
      0,
    )
    .from(
      text.children,
      { y: 30, opacity: 0, stagger: 0.15, ease: 'power2.out' },
      0.3,
    );

  ScrollTrigger.create({
    trigger: image,
    start: 'top 90%',
    end: 'top 40%',
    onUpdate: ({ progress }) => {
      if (progress > reveal.progress()) {
        gsap.to(reveal, { progress, duration: 0.5, overwrite: true });
      }
    },
  });
  ScrollTrigger.create({
    trigger: story,
    start: 'top bottom',
    onLeaveBack: () => {
      gsap.killTweensOf(reveal);
      reveal.progress(0);
    },
  });
};
