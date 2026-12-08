'use client';
import React, { Fragment, useEffect, useRef, useState } from 'react';
import { useProjectTechnologiesEntranceAnimation } from '@/hooks/useProjectTechnologiesEntranceAnimation';
import { useTechMapAnimation } from '@/hooks/useTechMapAnimation';
import type { TechLayer } from '@/lib/projectsInfo';
import MobileDrawer from '../MobileDrawer';
import TechMapColumn from './TechMapColumn';
import SectionHeader from './SectionHeader';
import TechCaption from './TechCaption';
import { inkOnDark } from '@/helpers/readableInk';
import { titleTints } from '@/helpers/noteShades';

type ProjectTechnologiesProps = {
  technologies: { title: string; layer: TechLayer; description: string }[];
  serverTitle?: string;
  serverWire?: string;
  color: string;
  brightColor?: string;
};

const where: Record<TechLayer, string> = {
  client: 'In the browser',
  motion: 'In the browser',
  server: 'On the server',
  data: 'Data + services',
  tools: 'Checked before shipping',
};

const Rule = () => (
  <div
    data-tech-wire
    className='h-px w-full origin-left bg-neutral-700 md:h-auto md:w-px md:origin-top'
  />
);

const mapColumns = [
  '',
  '',
  'md:grid-cols-[minmax(0,1.5fr)_1px_minmax(0,1fr)]',
  'md:grid-cols-[minmax(0,1.5fr)_1px_minmax(0,1fr)_1px_minmax(0,0.9fr)]',
];

const ProjectTechnologies = ({
  technologies,
  serverTitle = 'On the server',
  serverWire = 'requests',
  color,
  brightColor,
}: ProjectTechnologiesProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLParagraphElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // the first tool is already picked on desktop, where the caption shows
  useEffect(() => {
    if (window.innerWidth >= 768) setActiveIndex(0);
  }, []);

  useProjectTechnologiesEntranceAnimation(
    sectionRef,
    overlayRef,
    titleRef,
    noteRef,
  );
  const shownIndex = useTechMapAnimation(sectionRef, captionRef, activeIndex);

  const tools = technologies.map((tech, index) => ({ ...tech, index }));
  const of = (...layers: TechLayer[]) =>
    tools.filter((tool) => layers.includes(tool.layer));
  const checks = of('tools');
  const allParts = [
    {
      wire: '',
      title: where.client,
      list: of('client', 'motion'),
    },
    { wire: serverWire, title: serverTitle, list: of('server') },
    { wire: 'data', title: where.data, list: of('data') },
  ] as const;
  const parts = allParts.filter((part) => part.list.length);

  const onPick = (index: number) => {
    setActiveIndex(index);
    if (window.innerWidth < 768) setIsDrawerOpen(true);
  };
  const box = { activeIndex, onPick, color };
  // each part's title in its own soft shade of the page's colour
  const tints = titleTints(brightColor ?? color);
  const active = shownIndex === null ? null : technologies[shownIndex];
  const placeOf = (layer: TechLayer) =>
    layer === 'server' ? serverTitle : where[layer];
  const nameColor = brightColor ?? inkOnDark(color);
  const caption = (
    <TechCaption
      captionRef={captionRef}
      place={active ? placeOf(active.layer) : ''}
      title={active?.title}
      description={active?.description}
      nameColor={nameColor}
    />
  );
  const picked = activeIndex === null ? null : technologies[activeIndex];

  return (
    <div
      ref={sectionRef}
      className='relative flex min-h-dvh flex-col items-center overflow-hidden bg-neutral-100 px-[clamp(16px,6.5vw,96px)] gap-10 pb-[8vh] pt-[10vh]'
    >
      {/* Background overlay */}
      <div
        ref={overlayRef}
        className='absolute top-0 left-0 h-full w-full bg-neutral-900 translate-x-full'
      />

      <SectionHeader
        eyebrow='Under the hood'
        title="How it's wired"
        note='The stack drawn as the app actually runs. Tap any tool to read what it does here.'
        tone='dark'
        className='relative z-10 mix-blend-difference'
        titleRef={titleRef}
        noteRef={noteRef}
      />

      <div className='relative z-10 flex w-full flex-col gap-10 md:flex-1 md:justify-center'>
        <div
          data-tech-leave
          className={`grid grid-cols-1 gap-6 md:gap-x-9 ${mapColumns[parts.length]}`}
        >
          {parts.map((part, i) => (
            <Fragment key={part.title}>
              {i > 0 && <Rule />}
              <TechMapColumn
                {...box}
                title={part.title}
                tools={part.list}
                tint={tints[i]}
                label={
                  i > 0
                    ? `→ ${part.wire}`
                    : part.list.some((t) => t.layer === 'motion')
                      ? 'dashed: motion'
                      : undefined
                }
              />
            </Fragment>
          ))}
        </div>

        {checks.length > 0 && (
          <div data-tech-leave>
            <TechMapColumn
              {...box}
              title={where.tools}
              tools={checks}
              centred
            />
          </div>
        )}

        {caption}
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer
        isDrawerOpen={isDrawerOpen}
        setIsDrawerOpen={setIsDrawerOpen}
        tool={picked && { ...picked, place: placeOf(picked.layer) }}
        nameColor={nameColor}
      />
    </div>
  );
};

export default ProjectTechnologies;
