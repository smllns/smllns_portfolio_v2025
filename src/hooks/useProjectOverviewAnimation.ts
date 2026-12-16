'use client';
import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { followPointer, letGo } from '@/helpers/followPointer';
import {
  moveOverviewTextOnDesktop,
  moveOverviewTextOnPhone,
} from '@/helpers/project/overviewText';
import {
  flyOverviewImagesOnDesktop,
  flyOverviewImagesOnPhone,
} from '@/helpers/project/overviewImages';

// the Overview section: text and pictures move with the scroll, a picture follows the pointer

export const handleMove = (
  e: React.MouseEvent,
  i: number,
  imageRefs: React.RefObject<(HTMLDivElement | null)[]>,
  innerRefs: React.RefObject<(HTMLDivElement | null)[]>,
) => {
  const wrapper = imageRefs.current[i];
  const inner = innerRefs.current[i];
  if (wrapper && inner) followPointer(e, wrapper, inner);
};

export const handleLeave = (
  i: number,
  innerRefs: React.RefObject<(HTMLDivElement | null)[]>,
) => {
  const inner = innerRefs.current[i];
  if (inner) letGo(inner);
};

export function useProjectOverviewAnimations({
  containerRef,
  textRef,
  imageRefs,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  textRef: React.RefObject<HTMLDivElement | null>;
  imageRefs: React.RefObject<(HTMLDivElement | null)[]>;
}) {
  useEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;
    const images = imageRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!container || !text || images.length === 0) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () =>
        moveOverviewTextOnDesktop(container, text),
      );
      mm.add('(max-width: 767px)', () =>
        moveOverviewTextOnPhone(container, text),
      );

      mm.add('(min-width: 768px)', () =>
        flyOverviewImagesOnDesktop(container, images),
      );

      mm.add('(max-width: 768px)', () =>
        flyOverviewImagesOnPhone(container, images),
      );

      return () => mm.revert();
    });

    return () => {
      ctx.revert();
    };
  }, [containerRef, textRef, imageRefs]);
}
