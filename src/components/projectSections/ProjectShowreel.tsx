'use client';
import React, { useRef } from 'react';
import { useProjectShowreelAnimation } from '@/hooks/useProjectShowreelAnimation';
import SectionHeader from './SectionHeader';

type ProjectShowreelProps = {
  video: string;
  mobileVideo?: string;
  note?: string;
};

// A short muted clip of the project at work
const ProjectShowreel = ({
  video,
  mobileVideo,
  note,
}: ProjectShowreelProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  useProjectShowreelAnimation(sectionRef);

  return (
    <section
      ref={sectionRef}
      className='overflow-hidden bg-neutral-900 px-5 py-20 text-neutral-100 transition-colors duration-200 sm:px-8 sm:py-28 lg:px-16'
    >
      <div className='mx-auto flex max-w-7xl flex-col gap-10 sm:gap-14'>
        <SectionHeader
          eyebrow='Showreel'
          title='See it move'
          note={note}
          tone='dark'
        />

        <div
          data-reel-frame
          className={`relative overflow-hidden bg-black sm:aspect-video sm:w-full sm:rounded-3xl sm:border-0 ${
            mobileVideo
              ? 'aspect-720/1314 w-[min(72vw,320px)] self-center rounded-[40px] border-[6px] border-neutral-700'
              : 'aspect-video w-full rounded-2xl'
          }`}
        >
          <video
            key={mobileVideo ?? video}
            muted
            loop
            playsInline
            preload='metadata'
            aria-label='A short clip of the project'
            className='h-full w-full object-cover'
          >
            {mobileVideo && (
              <source src={mobileVideo} media='(max-width: 639px)' />
            )}
            <source src={video} />
          </video>
        </div>
      </div>
    </section>
  );
};

export default ProjectShowreel;
