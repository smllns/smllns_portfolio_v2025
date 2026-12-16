'use client';
import React from 'react';
import ArrowIcon from './ArrowIcon';
import { readableInk } from '@/helpers/readableInk';

type RoundArrowButtonProps = {
  direction: 'up' | 'down';
  color: string;
  shown: boolean;
  quiet?: boolean;
  className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color'>;

// round arrow button in a color (or outlined); on desktop hover it lifts and nudges the arrow
const RoundArrowButton = ({
  direction,
  color,
  shown,
  quiet = false,
  className = '',
  ...rest
}: RoundArrowButtonProps) => (
  <button
    type='button'
    tabIndex={shown ? 0 : -1}
    style={
      { '--fill': color, '--ink': readableInk(color) } as React.CSSProperties
    }
    className={`group grid size-11 cursor-pointer place-items-center rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.2)] motion-safe:transition-[opacity,translate,scale,box-shadow,background-color,border-color,color] motion-safe:duration-300 ${
      quiet
        ? 'border border-[#f5f5f5] bg-[rgba(23,23,23,0.6)] text-[#f5f5f5] hover:border-(--fill) hover:bg-(--fill) hover:text-(--ink) focus-visible:border-(--fill) focus-visible:bg-(--fill) focus-visible:text-(--ink)'
        : 'bg-(--fill) text-(--ink)'
    } hover:scale-110 hover:shadow-[0_12px_28px_rgba(0,0,0,0.28)] sm:size-12 ${
      shown ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
    } ${className}`}
    {...rest}
  >
    <span
      className={`motion-safe:transition-transform motion-safe:duration-300 ${
        direction === 'up'
          ? 'group-hover:-translate-y-0.5'
          : 'group-hover:translate-y-0.5'
      }`}
    >
      <ArrowIcon className={direction === 'up' ? '-rotate-90' : 'rotate-90'} />
    </span>
  </button>
);

export default RoundArrowButton;
