import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

// Once the title is in place the map slides in from the right with the
// scroll, all of it together on desktop and part by part on phones, where
// it's taller than the screen. At the end of the section it lifts away
export function useTechMapAnimation(
  sectionRef: React.RefObject<HTMLDivElement | null>,
  captionRef: React.RefObject<HTMLDivElement | null>,
  activeIndex: number | null,
) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const q = gsap.utils.selector(section);

    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
        calm: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, calm } = context.conditions as {
          isDesktop: boolean;
          calm: boolean;
        };
        if (calm) return;

        // from just past the right edge of the screen, no fading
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
            [...parts, captionRef.current?.parentElement].filter(Boolean),
            section,
            'top 40%',
            'top 15%',
          );
        } else {
          // phones: each part waits off to the right. Once its top crosses
          // 85% of the screen it slides in on its own, whole, so it never
          // stops halfway with its words cut off, and crossing back it slides
          // out on its own the same way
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

        // on the way out the map and the checks lift off the top of the
        // screen, no fading; their wrappers move, so the slide in above isn't
        // touched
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

        // the picked tool's name and description sink out of sight together, the
        // way the next section's heading comes down into place, and the line
        // above them shrinks into its middle, like the one in Behind the build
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
              // past the section's bottom edge, which hides them whole
              y: () => section.offsetHeight - topIn(section) + 40,
              // twice as quick as the line, gone halfway through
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
      },
    );

    return () => mm.revert();
  }, [sectionRef, captionRef]);

  // the old caption slips up and out before the new one rises in, so the
  // text never jumps
  const [shownIndex, setShownIndex] = useState(activeIndex);

  useEffect(() => {
    const caption = captionRef.current;
    if (!caption || activeIndex === shownIndex) return;
    if (shownIndex === null || activeIndex === null) {
      setShownIndex(activeIndex);
      return;
    }
    const out = gsap.to(caption.children, {
      y: -14,
      opacity: 0,
      duration: 0.18,
      stagger: 0.04,
      ease: 'power2.in',
      overwrite: 'auto',
      onComplete: () => setShownIndex(activeIndex),
    });
    return () => {
      out.kill();
    };
  }, [captionRef, activeIndex, shownIndex]);

  useEffect(() => {
    const caption = captionRef.current;
    if (!caption || shownIndex === null) return;
    gsap.fromTo(
      caption.children,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        stagger: 0.06,
        ease: 'power3.out',
        overwrite: 'auto',
      },
    );
  }, [captionRef, shownIndex]);

  return shownIndex;
}
