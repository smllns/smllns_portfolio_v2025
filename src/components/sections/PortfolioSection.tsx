'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useProjectMoreAnimation } from '@/hooks/useProjectMoreAnimation';
import { useSectionUnfold } from '@/hooks/useSectionUnfold';
import { projectIndex } from '@/lib/projectIndex';
import { navigateTo } from '@/helpers/navigateTo';
import SectionHeader from '../projectSections/SectionHeader';
import MoreRow from '../projectSections/MoreRow';
import ProjectStage from '../projects/ProjectStage';

const projects = projectIndex();

// home project list with a big card of the last hovered project; it unfolds to full screen
// (hooks/useSectionUnfold) and the rows slide in (hooks/useProjectMoreAnimation)
const PortfolioSection = () => {
  const router = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const peekRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  // the card follows a row only after a short hover, so sweeping the list doesn't flick through pictures
  const settle = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(settle.current), []);

  useProjectMoreAnimation(sectionRef, listRef, peekRef, true);
  useSectionUnfold(sectionRef);

  const open = (e: React.MouseEvent, link: string) => {
    e.preventDefault();
    navigateTo(link, router);
  };

  return (
    <div
      id='projects'
      ref={sectionRef}
      className='relative flex min-h-dvh flex-col justify-center gap-8 overflow-hidden bg-neutral-100 px-[clamp(16px,6.5vw,96px)] pt-[10vh] pb-[12vh] text-neutral-900'
    >
      <SectionHeader
        eyebrow='Selected work'
        title='Projects'
        note='Things I have built, at work and for myself. Pick one to read its story.'
        tone='light'
      />
      <div className='grid items-center gap-[4vw] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] lg:items-stretch'>
        <ProjectStage projects={projects} on={shown} onOpen={open} />
        {/* the rows reach the right edge, so their color does too */}
        <div
          ref={listRef}
          className='invisible relative -mx-[clamp(16px,6.5vw,96px)] lg:ml-0'
          onPointerLeave={() => setHovered(null)}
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
              short
              onEnter={() => {
                setHovered(i);
                window.clearTimeout(settle.current);
                settle.current = window.setTimeout(() => setShown(i), 120);
              }}
              onOpen={(e) => open(e, project.link)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortfolioSection;
