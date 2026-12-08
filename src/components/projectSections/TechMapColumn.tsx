'use client';
import React from 'react';
import type { TechLayer } from '@/lib/projectsInfo';
import { readableInk } from '@/helpers/readableInk';

type Tool = { title: string; layer: TechLayer; index: number };

type TechMapColumnProps = {
  title: string;
  tools: Tool[];
  label?: string;
  centred?: boolean;
  tint?: string;
  activeIndex: number | null;
  onPick: (index: number) => void;
  color: string;
};

// One part of the tech map: where these tools run, and the tools as plain words to pick. Motion tools get a dashed underline
const TechMapColumn = ({
  title,
  tools,
  label,
  centred,
  tint,
  activeIndex,
  onPick,
  color,
}: TechMapColumnProps) => (
  <div
    data-tech-box
    className={`flex flex-col gap-3 text-neutral-100 ${centred ? 'items-center' : ''}`}
  >
    {label && (
      <span className='text-xs uppercase tracking-widest text-neutral-400'>
        {label}
      </span>
    )}
    <span
      className={
        centred
          ? 'text-xs uppercase tracking-widest text-neutral-400'
          : 'font-holtwood text-lg uppercase leading-tight xl:text-xl'
      }
      style={{ color: tint }}
    >
      {title}
    </span>
    <div
      className={`-mx-3 flex flex-wrap gap-x-1 gap-y-1 ${centred ? 'justify-center' : ''}`}
    >
      {tools.map((tool) => {
        const active = activeIndex === tool.index;
        return (
          <button
            key={tool.index}
            data-tech-chip
            onClick={() => onPick(tool.index)}
            aria-pressed={active}
            style={
              active
                ? {
                    backgroundColor: color,
                    borderColor: color,
                    color: readableInk(color),
                  }
                : undefined
            }
            className='learn min-h-9 cursor-pointer rounded-full border border-transparent px-3 text-xs font-bold uppercase tracking-[0.04em] transition-[border-color] duration-200 hover:border-neutral-500 xl:min-h-10 xl:text-sm'
          >
            <span
              className={
                tool.layer === 'motion' && !active
                  ? 'underline decoration-neutral-500 decoration-dashed underline-offset-[5px]'
                  : undefined
              }
            >
              {tool.title}
            </span>
          </button>
        );
      })}
    </div>
  </div>
);

export default TechMapColumn;
