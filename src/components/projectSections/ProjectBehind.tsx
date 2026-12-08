'use client';
import React, { useRef } from 'react';
import Image from 'next/image';
import { useProjectBehindAnimation } from '@/hooks/useProjectBehindAnimation';
import type { BehindStory } from '@/lib/projectsInfo';
import SectionHeader from './SectionHeader';

type ProjectBehindProps = {
  stories: BehindStory[];
  color: string;
};

// The hard parts of the build. On desktop the section holds still and the stories slide past sideways; on phones they stack
const ProjectBehind = ({ stories, color }: ProjectBehindProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  useProjectBehindAnimation(sectionRef);

  return (
    <div>
      <section
        ref={sectionRef}
        className='overflow-hidden bg-neutral-100 text-neutral-900 md:flex md:h-dvh md:flex-col'
      >
        <SectionHeader
          eyebrow='The hard parts'
          title='Behind the build'
          note='Problems that took the longest, and how they got solved.'
          tone='light'
          className='mx-auto max-w-7xl px-5 pt-20 sm:px-8 sm:pt-28 md:pt-[10vh] lg:px-16'
        />

        <div
          data-behind-track
          className='flex flex-col pb-16 md:flex-1 md:flex-row md:pb-0'
        >
          {stories.map((story, i) => (
            <article
              key={story.title}
              data-behind-story
              className='grid shrink-0 items-center gap-8 px-5 pt-12 sm:px-8 md:w-screen md:grid-cols-[1.1fr_1fr] md:gap-16 md:pt-0 lg:px-16'
            >
              <div
                data-behind-image
                className='relative aspect-16/10 overflow-hidden rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.18)] md:max-h-[48dvh]'
              >
                <Image
                  src={story.image}
                  alt=''
                  fill
                  sizes='(min-width: 768px) 55vw, 100vw'
                  className='object-cover'
                  style={{ objectPosition: story.focus }}
                />
              </div>
              <div data-behind-text className='flex flex-col gap-4'>
                <span className='font-holtwood text-sm'>
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <h3 className='font-holtwood text-2xl uppercase leading-tight sm:text-3xl lg:text-4xl'>
                  {story.title}
                </h3>
                <p className='leading-relaxed'>
                  <b>The problem.</b> {story.problem}
                </p>
                <p className='leading-relaxed'>
                  <b>What I did.</b> {story.solution}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div
          data-behind-line
          className='mx-5 mb-[6vh] hidden h-0.5 bg-neutral-300 sm:mx-8 md:block lg:mx-16'
        >
          <div
            data-behind-progress
            className='h-full origin-left scale-x-0'
            style={{ backgroundColor: color }}
          />
        </div>
      </section>
    </div>
  );
};

export default ProjectBehind;
