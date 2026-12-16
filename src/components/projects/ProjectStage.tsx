import React, { useRef } from 'react';
import Image from 'next/image';
import { readableInk } from '@/helpers/readableInk';
import type { IndexedProject } from '@/lib/projectIndex';
import ArrowCircle from '../ArrowCircle';
import { followPointer, letGo } from '@/helpers/followPointer';

// easing for the card's color and pictures
const SOFT = 'duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]';

// big card beside the home project list, in the color of the last hovered project; wide screens only
// on hover the picture lifts and follows the pointer, like a project page's overview pictures
const ProjectStage = ({
  projects,
  on,
  onOpen,
}: {
  projects: IndexedProject[];
  on: number;
  onOpen: (e: React.MouseEvent, link: string) => void;
}) => {
  const project = projects[on];
  const ink = readableInk(project.color);
  const drift = useRef<HTMLDivElement>(null);
  return (
    <a
      href={project.link}
      onClick={(e) => onOpen(e, project.link)}
      data-more-stage
      className={`learn group relative z-10 hidden min-h-80 overflow-hidden rounded-3xl ring-10 ring-neutral-100 transition-colors @container-[size] lg:block ${SOFT}`}
      style={{ backgroundColor: project.color, color: ink }}
      onMouseMove={(e) =>
        drift.current && followPointer(e, e.currentTarget, drift.current)
      }
      onMouseLeave={() => drift.current && letGo(drift.current)}
    >
      <div
        ref={drift}
        className='absolute inset-0 grid place-items-center pt-6 pb-14'
      >
        {projects.map((p, i) => (
          <div
            key={p.link}
            className={`relative aspect-16/10 w-[min(82cqw,110cqh)] overflow-hidden rounded-xl [grid-area:1/1] shadow-[0_30px_60px_rgba(0,0,0,0.25)] transition-[opacity,scale,translate,box-shadow] ${SOFT} ${
              i === on
                ? 'opacity-100 group-hover:-translate-y-2 group-hover:shadow-[0_44px_80px_rgba(0,0,0,0.32)]'
                : 'scale-[1.04] opacity-0'
            }`}
          >
            <Image
              src={p.image}
              alt={i === on ? p.name : ''}
              fill
              sizes='40vw'
              className='object-cover transition-[scale] duration-[1.6s] ease-out group-hover:scale-[1.06]'
            />
          </div>
        ))}
      </div>
      <ArrowCircle
        className={`absolute top-5 right-5 -translate-x-1 translate-y-1 opacity-0 transition-[opacity,translate] group-hover:translate-0 group-hover:opacity-100 ${SOFT}`}
      />
      <span className='absolute inset-x-6 bottom-5 flex justify-between text-xs uppercase tracking-[0.14em] sm:text-sm'>
        <span>{project.type}</span>
        <span>{project.year}</span>
      </span>
    </a>
  );
};

export default ProjectStage;
