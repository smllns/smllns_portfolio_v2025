'use client';

import { ReactNode, useEffect, useState } from 'react';
import { FLOWERS, flowerSrc } from '@/lib/flowers';
import { introSlices } from '@/helpers/garden/intro';
import { homePlate } from '@/helpers/garden/homePlate';
import { useFirstVisit } from '@/hooks/useFirstVisit';
import { randomIndex } from '@/helpers/random';

type Props = {
  children: ReactNode;
};

// first visit to a page opened directly (not home, whose hero has its own loader) 
export default function PageWithLoader({ children }: Props) {
  const first = useFirstVisit();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!first) return;
    let alive = true;
    window.lenis?.stop();
    const pick = randomIndex(FLOWERS.length);
    introSlices(flowerSrc(pick), homePlate(), true, FLOWERS[pick].brightness).then((hand) => {
      window.lenis?.start();
      if (!alive) return;
      setDone(true);
      // the loader opens once the page is drawn under it
      requestAnimationFrame(() => requestAnimationFrame(() => hand.done?.()));
    });
    return () => {
      alive = false;
      window.lenis?.start();
      document.querySelectorAll('.garden-intro:not(.boot), .garden-inv').forEach((el) => el.remove());
    };
  }, [first]);

  // tells BootCoverGuard that this page clears the loader screen itself
  return (
    <>
      <div data-loader hidden />
      {first && !done ? null : children}
    </>
  );
}
