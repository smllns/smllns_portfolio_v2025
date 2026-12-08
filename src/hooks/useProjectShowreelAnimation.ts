import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';
import { slideHeadingIn } from '@/helpers/slideHeadingIn';

gsap.registerPlugin(ScrollTrigger);

export function useProjectShowreelAnimation(
  sectionRef: React.RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const frame = section.querySelector<HTMLElement>('[data-reel-frame]');
    const video = section.querySelector('video');
    if (!frame || !video) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: '(max-width: 639px)',
        isDesktop: '(min-width: 640px)',
        calm: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isMobile, calm } = context.conditions as {
          isMobile: boolean;
          calm: boolean;
        };

        gsap.to(section, {
          backgroundColor: '#f5f5f5',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'bottom 35%',
            end: 'bottom 30%',
            scrub: 1,
          },
        });

        // nothing plays by itself: the viewer starts the clip
        if (calm) {
          video.controls = true;
          return;
        }

        // the clip runs only while it's on screen
        const watch = new IntersectionObserver(([entry]) =>
          entry.isIntersecting ? video.play().catch(() => {}) : video.pause(),
        );
        watch.observe(frame);

        slideHeadingIn(section, 'top 50%', 'top 35%');

        // the frame opens from a small window to the full width as it scrolls in
        // the frame's own corners: a phone's on phones when there is a
        // phone recording
        const radius = parseFloat(getComputedStyle(frame).borderTopLeftRadius);
        const inset = isMobile ? '18% 26%' : '14% 20%';
        gsap
          .timeline({
            scrollTrigger: {
              trigger: frame,
              start: 'top 95%',
              end: 'center 55%',
              scrub: 1,
            },
          })
          .fromTo(
            frame,
            { clipPath: `inset(${inset} round ${radius}px)` },
            { clipPath: `inset(0% 0% round ${radius}px)`, ease: 'none' },
          )
          .fromTo(video, { scale: 1.3 }, { scale: 1, ease: 'none' }, 0);

        // on the way out it closes into a small window again, as the light page comes in
        gsap
          .timeline({
            scrollTrigger: {
              trigger: frame,
              start: isMobile ? 'bottom 40%' : 'bottom 60%',
              end: isMobile ? 'bottom 0%' : 'bottom 10%',
              scrub: 1,
            },
          })
          .fromTo(
            frame,
            { clipPath: `inset(0% 0% round ${radius}px)` },
            {
              clipPath: `inset(${inset} round ${radius}px)`,
              ease: 'none',
              immediateRender: false,
            },
          )
          .fromTo(
            video,
            { scale: 1 },
            { scale: 1.15, ease: 'none', immediateRender: false },
            0,
          );

        return () => watch.disconnect();
      },
    );

    return () => mm.revert();
  }, [sectionRef]);
}
