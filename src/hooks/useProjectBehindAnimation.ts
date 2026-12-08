import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';
import { revealStoryOnPhone } from '@/helpers/revealStoryOnPhone';
import { clearBehindOnLeave } from '@/helpers/clearBehindOnLeave';
import { slideHeadingIn } from '@/helpers/slideHeadingIn';

gsap.registerPlugin(ScrollTrigger);

export function useProjectBehindAnimation(
  sectionRef: React.RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const q = gsap.utils.selector(section);
    const track = section.querySelector<HTMLElement>('[data-behind-track]');
    if (!track) return;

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

        slideHeadingIn(section, 'top 70%', 'top 35%');

        if (isDesktop) {
          // the section holds still while the stories slide past, each
          // picture drifting at its own pace and each text following in
          const distance = () => track.scrollWidth - window.innerWidth;
          // once the scroll stops, it settles on the nearest story
          const stops = q('[data-behind-story]').length - 1;
          const slide = gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              snap:
                stops > 0
                  ? {
                      snapTo: 1 / stops,
                      duration: { min: 0.3, max: 0.8 },
                      delay: 0.15,
                      ease: 'power2.inOut',
                    }
                  : undefined,
            },
          });

          gsap.to(q('[data-behind-progress]'), {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: () => `+=${distance()}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          q('[data-behind-image]').forEach((frame) => {
            const scrollTrigger = {
              trigger: frame,
              containerAnimation: slide,
              start: 'left right',
              end: 'right left',
              scrub: true,
            };
            gsap.fromTo(
              frame,
              { x: 80 },
              { x: -80, ease: 'none', scrollTrigger },
            );
            gsap.fromTo(
              frame.querySelectorAll('img'),
              { xPercent: -2.5, scale: 1.06 },
              { xPercent: 2.5, ease: 'none', scrollTrigger },
            );
          });

          q('[data-behind-image]').forEach((frame, i) => {
            if (i === 0) return;
            gsap.fromTo(
              frame,
              { clipPath: 'inset(0% 100% 0% 0% round 16px)' },
              {
                clipPath: 'inset(0% 0% 0% 0% round 16px)',
                ease: 'power1.inOut',
                scrollTrigger: {
                  trigger: frame,
                  containerAnimation: slide,
                  start: 'left 95%',
                  end: 'left 35%',
                  scrub: true,
                },
              },
            );
          });

          q('[data-behind-text]').forEach((text, i) => {
            if (i === 0) return;
            gsap.from(text.children, {
              x: 60,
              opacity: 0,
              stagger: 0.08,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: text,
                containerAnimation: slide,
                start: 'left 85%',
                toggleActions: 'play none none reverse',
              },
            });
          });

          clearBehindOnLeave(section);

          const [firstImage] = q('[data-behind-image]');
          const [firstText] = q('[data-behind-text]');
          if (firstImage && firstText) {
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: section,
                  start: 'top 55%',
                  end: 'top 5%',
                  scrub: 1,
                },
              })
              .fromTo(
                firstImage,
                { clipPath: 'inset(0% 100% 0% 0% round 16px)' },
                {
                  clipPath: 'inset(0% 0% 0% 0% round 16px)',
                  ease: 'power1.inOut',
                },
              )
              .from(
                firstText.children,
                { x: 60, opacity: 0, stagger: 0.08, ease: 'power2.out' },
                0.4,
              );
          }
          return;
        }

        q('[data-behind-story]').forEach(revealStoryOnPhone);

        gsap.to(track, {
          y: () => -window.innerHeight * 0.6,
          ease: 'power1.in',
          scrollTrigger: {
            trigger: section,
            start: 'bottom 95%',
            end: 'bottom 60%',
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      },
    );

    return () => mm.revert();
  }, [sectionRef]);
}
