'use client';
import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Footer from '../Footer';
import { useRouter } from 'next/navigation';
import { useProjectMoreAnimation } from '@/hooks/useProjectMoreAnimation';
import type { OtherProject } from '@/lib/otherProjects';
import SectionHeader from './SectionHeader';
import MoreRow from './MoreRow';
import { navigateTo } from '@/helpers/navigateTo';

const ProjectMore = ({ projects }: { projects: OtherProject[] }) => {
  const router = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const peekRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const peek = useProjectMoreAnimation(sectionRef, listRef, peekRef);

  const open = (e: React.MouseEvent, link: string) => {
    e.preventDefault();
    navigateTo(link, router);
  };

  return (
    <div
      ref={sectionRef}
      className='relative flex min-h-dvh flex-col gap-8 overflow-hidden bg-neutral-100 px-[clamp(16px,6.5vw,96px)] pt-[10vh] pb-16 text-neutral-900 sm:pb-[calc(20vh+16px)]'
    >
      <SectionHeader
        eyebrow='Keep exploring'
        title='Other projects'
        note='Everything else I have built. Pick one to read its story.'
        tone='light'
      />

      <div
        ref={listRef}
        className='invisible relative -mx-[clamp(16px,6.5vw,96px)]'
        onPointerMove={peek.follow}
        onPointerLeave={() => {
          setHovered(null);
          peek.hide();
        }}
      >
        <span
          data-more-line
          className='absolute inset-x-0 top-0 h-px bg-neutral-300'
        />
        {projects.map((project, i) => (
          <MoreRow
            key={project.link}
            project={project}
            on={hovered === i}
            onEnter={() => setHovered(i)}
            onOpen={(e) => open(e, project.link)}
          />
        ))}

        {/* The hovered project's picture, next to the pointer */}
        <div
          ref={peekRef}
          aria-hidden
          className='pointer-events-none invisible absolute left-0 top-0 hidden aspect-16/10 w-[clamp(200px,20vw,300px)] overflow-hidden rounded-2xl shadow-[0_24px_50px_rgba(0,0,0,0.25)] md:block'
        >
          {projects.map((project, i) => (
            <Image
              key={project.link}
              src={project.image}
              alt=''
              fill
              sizes='300px'
              className={`object-cover transition-opacity duration-300 ${hovered === i ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>
      </div>

      {/* Desktop Footer */}
      <div className='hidden sm:block'>
        <Footer />
      </div>
    </div>
  );
};

export default ProjectMore;
