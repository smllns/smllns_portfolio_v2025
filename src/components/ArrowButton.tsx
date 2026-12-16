import React from 'react';
import { readableInk } from '@/helpers/readableInk';
import ArrowCircle from './ArrowCircle';

type ArrowButtonProps = {
  to: React.ComponentProps<typeof ArrowCircle>['to'];
  fill?: string;
  dark?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

// a round arrow button that fills with a color when pointed at
const ArrowButton = ({
  to,
  fill = '#ff6fb5',
  dark = false,
  className = '',
  ...rest
}: ArrowButtonProps) => (
  <button
    type='button'
    style={
      { '--fill': fill, '--ink': readableInk(fill) } as React.CSSProperties
    }
    className={`group cursor-pointer ${className}`}
    {...rest}
  >
    <ArrowCircle
      to={to}
      className={`transition-[background-color,border-color,color] duration-300 group-hover:border-(--fill) group-hover:bg-(--fill) group-hover:text-(--ink) ${
        dark ? 'text-neutral-900' : ''
      }`}
    />
  </button>
);

export default ArrowButton;
