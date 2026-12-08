import React from 'react';

// A thin arrow pointing right
const ArrowIcon = ({ className = '' }: { className?: string }) => (
  <svg
    viewBox='0 0 20 20'
    className={`size-4 ${className}`}
    fill='none'
    stroke='currentColor'
    strokeWidth='1.6'
    strokeLinecap='round'
    aria-hidden
  >
    <path d='M4 10h12M11 5l5 5-5 5' />
  </svg>
);

export default ArrowIcon;
