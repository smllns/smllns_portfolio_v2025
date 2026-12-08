import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger, SplitText);

export function useProjectFactsAnimation(
  sectionRef: React.RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tagline = section.querySelector('[data-facts-tagline]');
      const rule = section.querySelector('[data-facts-rule]');
      const facts = section.querySelectorAll('[data-fact]');

      if (tagline) {
        const split = new SplitText(tagline, { type: 'words', mask: 'words' });
        gsap.from(split.words, {
          yPercent: 105,
          duration: 0.9,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: tagline,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      }

      gsap.from(rule, {
        scaleX: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          end: 'top 30%',
          scrub: true,
        },
      });

      gsap.from(facts, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: rule,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    return () => mm.revert();
  }, [sectionRef]);
}
