'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { navigateTo } from '@/helpers/navigateTo';
import ArrowCircle from './ArrowCircle';

const ROWS = [
  { name: 'Home', href: '/' },
  { name: 'Projects', href: '/?to=projects' },
  { name: 'About', href: '/?to=about' },
  { name: 'Contacts', href: '/?to=contacts' },
];

// where to go from the 404 page, as rows like the contact links; on hover pink rises up the row
const LostLinks = () => {
  const router = useRouter();
  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    // straight to a section: the first-visit loader would only be in the way
    if (href !== '/') sessionStorage.setItem('hasShownLoader', 'true');
    navigateTo(href, router);
  };

  return (
    <ul className='relative z-10 -mx-[clamp(16px,6.5vw,96px)]'>
      {ROWS.map(({ name, href }, i) => (
        <li
          key={name}
          data-lost
          data-lost-row
          className='border-b border-neutral-100/15 first:border-t'
        >
          <a
            href={href}
            onClick={(e) => go(e, href)}
            className='group relative grid grid-cols-[48px_minmax(0,1fr)_44px] items-center overflow-hidden px-[clamp(16px,6.5vw,96px)] py-4 sm:grid-cols-[80px_minmax(0,1fr)_44px]'
          >
            <span className='absolute inset-0 origin-bottom scale-y-0 bg-[#ff6fb5] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100' />
            <span className='relative font-holtwood text-sm transition-colors duration-500 group-hover:text-neutral-900'>
              0{i + 1}.
            </span>
            <span className='relative font-holtwood text-[clamp(28px,3.2vw,48px)] leading-none uppercase transition-[color,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:text-neutral-900'>
              {name}
            </span>
            <ArrowCircle className='relative transition-[color,background-color,border-color] duration-500 group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-[#ff6fb5]' />
          </a>
        </li>
      ))}
    </ul>
  );
};

export default LostLinks;
