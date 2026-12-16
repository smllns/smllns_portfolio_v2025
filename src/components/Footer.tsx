'use client';

import React, { useRef } from 'react';
import { CONTACTS, CV_FILE } from '@/lib/cvInfo';
import { scrollToTop } from '@/helpers/scrollPage';
import ArrowButton from './ArrowButton';
import JellyLetters from './JellyLetters';
import { useFooterRise } from '@/hooks/useFooterRise';

const LINKS = [
  { label: 'Email', href: `mailto:${CONTACTS.email}` },
  { label: 'GitHub', href: CONTACTS.github },
  { label: 'LinkedIn', href: CONTACTS.linkedIn },
  { label: 'CV', href: CV_FILE, download: true },
];

export default function Footer({ className = '' }: { className?: string }) {
  const nameRef = useRef<HTMLParagraphElement>(null);
  useFooterRise(nameRef);

  return (
    <footer className={`relative overflow-hidden ${className}`}>
      <div className='relative z-10 mx-[clamp(16px,6.5vw,96px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-current/15 py-6'>
        <nav className='flex flex-wrap gap-x-6 gap-y-2 text-[13px] uppercase tracking-[0.14em]'>
          {LINKS.map(({ label, href, download }) => (
            <a
              key={label}
              href={href}
              download={download || undefined}
              target={
                download || href.startsWith('mailto:') ? undefined : '_blank'
              }
              rel='noopener noreferrer'
              className={`relative transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-center after:scale-x-0 after:bg-current after:transition-transform after:duration-400 hover:text-[#ff6fb5] hover:after:scale-x-100 ${download ? 'download' : ''}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <span className='text-xs uppercase tracking-[0.2em] opacity-60'>
          Sofia · © {new Date().getFullYear()}
        </span>
        <ArrowButton
          to='up'
          onClick={scrollToTop}
          aria-label='Back to top'
          className='transition-[translate] duration-300 hover:-translate-y-0.5'
        />
      </div>
      <p
        ref={nameRef}
        className='-mb-[0.2em] flex justify-between px-[1vw] font-holtwood text-[18.6vw] leading-[0.8] uppercase select-none'
      >
        <JellyLetters lines={['smllns']} spread />
      </p>
    </footer>
  );
}
