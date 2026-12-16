// things that come in when scrolled to and leave, quicker, when scrolled back above them
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// called with true when the trigger passes the start line, false when scrolled back above
export const whenReached = (
  trigger: Element,
  to: (on: boolean) => void,
  start = 'top 88%',
) =>
  ScrollTrigger.create({
    trigger,
    start,
    onEnter: () => to(true),
    onLeaveBack: () => to(false),
  });

// plays a paused timeline when reached and reverses it, quicker, on the way back
export const playWhenReached = (
  trigger: Element,
  timeline: gsap.core.Timeline,
  start = 'top 88%',
  back = 1.8,
) =>
  whenReached(
    trigger,
    (on) =>
      on ? timeline.timeScale(1).play() : timeline.timeScale(back).reverse(),
    start,
  );

// a line of words opening from the left as it rises into place
export const OPENS_FROM_LEFT = {
  hidden: { clipPath: 'inset(0 100% 0 0)', y: 14, opacity: 0 },
  shown: { clipPath: 'inset(0 0% 0 0)', y: 0, opacity: 1 },
};
export const opensFromLeft = (el: Element, duration = 0.9) =>
  gsap.timeline({ paused: true }).fromTo(el, OPENS_FROM_LEFT.hidden, {
    ...OPENS_FROM_LEFT.shown,
    duration,
    ease: 'power3.out',
  });

// things that come in together when told; leaving is quicker than coming
export function slide(
  targets: gsap.TweenTarget,
  hidden: gsap.TweenVars,
  shown: gsap.TweenVars,
  duration: number,
  stagger = 0,
) {
  gsap.set(targets, hidden);
  return (on: boolean) => {
    gsap.killTweensOf(targets);
    gsap.to(
      targets,
      on
        ? { ...shown, duration, stagger, ease: 'power3.out' }
        : {
            ...hidden,
            duration: duration / 1.8,
            stagger: stagger / 2,
            ease: 'power2.in',
          },
    );
  };
}
