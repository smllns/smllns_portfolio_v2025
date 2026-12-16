import React from 'react';
import { readableInk } from '@/helpers/readableInk';
import type { IndexedProject } from '@/lib/projectIndex';
import ArrowCircle from '../ArrowCircle';

const Words = ({
  project,
  on,
  plain,
  short,
}: {
  project: IndexedProject;
  on: boolean;
  plain?: boolean;
  short?: boolean;
}) => {
  const muted = plain ? 'text-neutral-600' : '';
  // short: just number, name and arrow, for a list that shares the width
  const columns = short
    ? 'md:grid-cols-[56px_minmax(0,1fr)_44px] md:pl-6 md:h-[clamp(56px,9vh,120px)]'
    : 'md:grid-cols-[56px_minmax(0,1fr)_minmax(0,260px)_140px_44px] md:h-[clamp(56px,8vh,88px)]';
  return (
    <div
      className={`grid grid-cols-[40px_minmax(0,1fr)_44px] items-center gap-x-4 gap-y-1 px-[clamp(16px,6.5vw,96px)] py-5 transition-transform duration-300 ease-out md:gap-x-6 md:py-0 ${columns}`}
      style={{ transform: on ? 'translateX(24px)' : 'none' }}
    >
      <span className='font-holtwood text-sm'>{project.number}.</span>
      <span
        className={`font-holtwood text-xl uppercase leading-tight sm:text-2xl ${short ? 'md:text-[clamp(20px,1.9vw,40px)]' : 'md:text-[clamp(24px,2.4vw,36px)]'}`}
      >
        {project.name}
      </span>
      <span
        className={`col-start-2 row-start-2 text-sm md:col-start-auto md:row-start-auto md:text-base ${short ? 'md:hidden' : ''} ${muted}`}
      >
        {project.type}
      </span>
      {!short && (
        <span className={`hidden md:block ${muted}`}>{project.year}</span>
      )}
      <ArrowCircle
        to='right'
        className={`col-start-3 row-span-2 row-start-1 md:col-start-auto md:row-span-1 md:row-start-auto ${plain ? 'md:opacity-0' : ''}`}
        // phones have no hover, so the plain arrow always shows, filled with the project's color
        style={
          plain
            ? {
                backgroundColor: project.color,
                borderColor: project.color,
                color: readableInk(project.color),
              }
            : undefined
        }
      />
    </div>
  );
};

// one row of the project index; on hover its colour fades in and the words lean right
// words are drawn twice so they read during the fade; a short row's colour spans the full width
const MoreRow = ({
  project,
  on,
  short,
  onEnter,
  onOpen,
}: {
  project: IndexedProject;
  on: boolean;
  short?: boolean;
  onEnter: () => void;
  onOpen: (e: React.MouseEvent) => void;
}) => (
  <a
    href={project.link}
    data-more-row
    onClick={onOpen}
    // only a mouse lights the row up; on a phone a tap just opens it
    onPointerEnter={(e) => e.pointerType === 'mouse' && onEnter()}
    className='relative block [-webkit-tap-highlight-color:transparent]'
  >
    {short && (
      <span
        aria-hidden
        className='absolute -top-px bottom-0 right-0 z-1 w-screen transition-opacity duration-300'
        style={{ backgroundColor: project.color, opacity: on ? 1 : 0 }}
      />
    )}
    <div data-more-words className='relative z-2'>
      <Words project={project} on={on} short={short} plain />
    </div>
    <div
      data-more-words
      aria-hidden
      className='absolute inset-0 z-2 transition-opacity duration-300'
      style={{
        backgroundColor: short ? undefined : project.color,
        color: readableInk(project.color),
        opacity: on ? 1 : 0,
      }}
    >
      <Words project={project} on={on} short={short} />
    </div>
    <span
      data-more-line
      className='absolute inset-x-0 bottom-0 h-px bg-neutral-300'
    />
  </a>
);

export default MoreRow;
