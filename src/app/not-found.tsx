'use client';

// 404 page: a big "Lost?" with an orchid to drag about, and where to go instead
import { useRef } from 'react';
import { useLostReveal } from '@/hooks/useLostReveal';
import JellyLetters from '@/components/JellyLetters';
import GrabOrchid from '@/components/GrabOrchid';
import LostLinks from '@/components/LostLinks';

export default function NotFound() {
  const pageRef = useRef<HTMLElement>(null);
  useLostReveal(pageRef);

  return (
    <main
      ref={pageRef}
      className='relative flex min-h-dvh w-screen flex-col justify-center gap-[4vh] overflow-hidden bg-neutral-900 px-[clamp(16px,6.5vw,96px)] py-[8vh] text-neutral-100'
    >
      <GrabOrchid />
      {/* the text in front of the orchid */}
      <div className='relative z-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between'>
        <div className='flex flex-col gap-4'>
          <p
            data-lost
            data-lost-eyebrow
            className='text-xs uppercase tracking-[0.25em] text-neutral-400'
          >
            Error · 404 · page not found
          </p>
          <h1
            data-lost
            aria-label='Lost?'
            className='w-fit font-holtwood text-[clamp(80px,13vw,210px)] leading-[0.85] uppercase'
          >
            <JellyLetters lines={['Lost?']} />
          </h1>
        </div>
        <p
          data-lost
          data-lost-lead
          className='max-w-xs text-base leading-relaxed text-neutral-300'
        >
          Nothing grows at this address. Pick where to go instead.
        </p>
      </div>
      <LostLinks />
    </main>
  );
}
