'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { navigateTo } from '@/helpers/navigateTo';
import ArrowButton from './ArrowButton';

// the round arrow back to the home page, at the top of a project page
const BackButton = ({ color }: { color: string }) => {
  const router = useRouter();
  return (
    <ArrowButton
      to='left'
      dark
      fill={color}
      aria-label='Back to the home page'
      onClick={() => navigateTo('/', router)}
      className='transition-[translate] duration-300 hover:-translate-x-0.5'
    />
  );
};

export default BackButton;
