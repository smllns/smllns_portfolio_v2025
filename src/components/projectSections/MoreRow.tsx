import React from 'react';
import { readableInk } from '@/helpers/readableInk';
import type { OtherProject } from '@/lib/otherProjects';
import ArrowIcon from '../ArrowIcon';

const Words = ({
  project,
  on,
  plain,
}: {
  project: OtherProject;
  on: boolean;
  plain?: boolean;
}) => {
  const muted = plain ? 'text-neutral-600' : '';
  return (
    <div
      className='grid grid-cols-[40px_minmax(0,1fr)_44px] items-center gap-x-4 gap-y-1 px-[clamp(16px,6.5vw,96px)] py-5 transition-transform duration-300 ease-out md:h-[clamp(56px,8vh,88px)] md:grid-cols-[56px_minmax(0,1fr)_minmax(0,260px)_140px_44px] md:gap-x-6 md:py-0'
      style={{ transform: on ? 'translateX(24px)' : 'none' }}
    >
      <span className='font-holtwood text-sm'>{project.number}.</span>
      <span className='font-holtwood text-xl uppercase leading-tight sm:text-2xl md:text-[clamp(24px,2.4vw,36px)]'>
        {project.name}
      </span>
      <span
        className={`col-start-2 row-start-2 text-sm md:col-start-auto md:row-start-auto md:text-base ${muted}`}
      >
        {project.type}
      </span>
      <span className={`hidden md:block ${muted}`}>{project.year}</span>
      <span
        className={`col-start-3 row-span-2 row-start-1 grid size-11 place-items-center rounded-full border-[1.5px] border-current md:col-start-auto md:row-span-1 md:row-start-auto ${plain ? 'md:opacity-0' : ''}`}
        // on phones, where nothing is hovered, the plain arrow always shows,  filled with the project's colour
        style={
          plain
            ? {
                backgroundColor: project.color,
                borderColor: project.color,
                color: readableInk(project.color),
              }
            : undefined
        }
      >
        <ArrowIcon />
      </span>
    </div>
  );
};

// One project in the index. On hover its colour fades in while the words
// lean right; the words on the colour are drawn a second time on top, so
// they read at every moment of the fade
const MoreRow = ({
  project,
  on,
  onEnter,
  onOpen,
}: {
  project: OtherProject;
  on: boolean;
  onEnter: () => void;
  onOpen: (e: React.MouseEvent) => void;
}) => (
  <a
    href={project.link}
    data-more-row
    onClick={onOpen}
    // only a mouse lights the row up; on a phone the tap just opens it,
    // without the colour and the nudge jumping in first
    onPointerEnter={(e) => e.pointerType === 'mouse' && onEnter()}
    className='relative block [-webkit-tap-highlight-color:transparent]'
  >
    <div data-more-words>
      <Words project={project} on={on} plain />
    </div>
    <div
      data-more-words
      aria-hidden
      className='absolute inset-0 transition-opacity duration-300'
      style={{
        backgroundColor: project.color,
        color: readableInk(project.color),
        opacity: on ? 1 : 0,
      }}
    >
      <Words project={project} on={on} />
    </div>
    <span
      data-more-line
      className='absolute inset-x-0 bottom-0 h-px bg-neutral-300'
    />
  </a>
);

export default MoreRow;
