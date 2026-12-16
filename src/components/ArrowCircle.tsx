import React from 'react';
import ArrowIcon from './ArrowIcon';

const TURN = {
  right: '',
  left: 'rotate-180',
  up: '-rotate-90',
  down: 'rotate-90',
  out: '-rotate-45',
};

// the outlined round arrow used all over the site
const ArrowCircle = ({
  to = 'out',
  className = '',
  style,
}: {
  to?: keyof typeof TURN;
  className?: string;
  style?: React.CSSProperties;
}) => (
  <span
    style={style}
    className={`grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-current ${className}`}
  >
    <ArrowIcon className={TURN[to]} />
  </span>
);

export default ArrowCircle;
