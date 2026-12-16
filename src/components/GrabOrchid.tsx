'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useThrowable } from '@/hooks/useThrowable';
import { DESK_ORCHID, flowerSrc } from '@/lib/flowers';

// starts up and to the right of the heading
const besideHeading = (screen: HTMLElement, size: number): [number, number] => {
  const h = screen.querySelector('h1')!.getBoundingClientRect();
  const s = screen.getBoundingClientRect();
  return [h.right - s.left + size * 0.85, h.top - s.top - size * 0.1];
};

// the 404 page's orchid: grows in once, then can be picked up and thrown about, under the text
export default function GrabOrchid() {
  const ref = useRef<HTMLImageElement>(null);
  useThrowable(ref, besideHeading);

  return (
    <Image
      ref={ref}
      src={flowerSrc(DESK_ORCHID)}
      alt=''
      width={480}
      height={480}
      unoptimized
      priority
      draggable={false}
      className='grabme invisible absolute top-0 left-0 size-[clamp(130px,18vw,300px)] object-contain drop-shadow-[0_16px_22px_rgba(0,0,0,0.55)] will-change-transform'
    />
  );
}
