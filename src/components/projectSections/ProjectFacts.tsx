'use client';
import React, { useRef } from 'react';
import { useProjectFactsAnimation } from '@/hooks/useProjectFactsAnimation';
import { readableInk } from '@/helpers/readableInk';
import LiveLink from '../LiveLink';

type ProjectFactsProps = {
  color: string;
  name: string;
  tagline?: string;
  year?: string;
  type?: string;
  platform?: string;
  link: string;
  code?: string;
};

// Sits right under the hero, on the project's own color
const ProjectFacts = ({
  color,
  name,
  tagline,
  year,
  type,
  platform,
  link,
  code,
}: ProjectFactsProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  useProjectFactsAnimation(sectionRef);

  const facts = [
    ['Year', year],
    ['Type', type],
    ['Platform', platform],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  if (!tagline && !facts.length) return null;

  return (
    <section
      ref={sectionRef}
      className='flex flex-col gap-14 px-5 py-20 sm:gap-16 sm:px-8 sm:py-28 lg:px-16'
      style={{ backgroundColor: color, color: readableInk(color) }}
    >
      {tagline && (
        <p
          data-facts-tagline
          className='max-w-5xl font-holtwood text-3xl uppercase leading-tight sm:text-4xl lg:text-5xl'
        >
          {tagline}
        </p>
      )}

      <div className='relative grid grid-cols-2 gap-x-8 gap-y-6 pt-6 sm:grid-cols-4'>
        <div
          data-facts-rule
          aria-hidden='true'
          className='absolute inset-x-0 top-0 h-px origin-left bg-current'
        />

        {facts.map(([label, value]) => (
          <div key={label} data-fact className='flex flex-col gap-2'>
            <span className='text-xs uppercase tracking-[0.2em]'>{label}</span>
            <span className='text-base leading-relaxed sm:text-lg'>
              {value}
            </span>
          </div>
        ))}

        <div data-fact className='flex flex-col gap-4'>
          <LiveLink href={link} text={name} />
          {code && (
            <LiveLink
              href={code}
              label='Code'
              text='GitHub'
              cursorClass='codelink'
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectFacts;
