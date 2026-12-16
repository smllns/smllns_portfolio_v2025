import React from 'react';
import { CONTACTS, CV_FILE } from '@/lib/cvInfo';
import ArrowCircle from '../ArrowCircle';

const ROWS = [
  { label: 'Email', value: CONTACTS.email, href: `mailto:${CONTACTS.email}` },
  { label: 'GitHub', value: 'github.com/smllns', href: CONTACTS.github },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/smllns',
    href: CONTACTS.linkedIn,
  },
  { label: 'CV', value: 'Download as PDF', href: CV_FILE, download: true },
];

// contact links as rows like the project index; on hover pink rises up the row and the arrow fills
const ContactLinks = () => (
  <ul>
    {ROWS.map(({ label, value, href, download }) => (
      <li
        key={label}
        data-reveal-row
        className='border-b border-neutral-100/15 first:border-t'
      >
        <a
          href={href}
          download={download || undefined}
          target={download || href.startsWith('mailto:') ? undefined : '_blank'}
          rel='noopener noreferrer'
          className={`group relative grid grid-cols-[88px_minmax(0,1fr)_44px] items-center gap-4 overflow-hidden py-3 lg:py-3.5 ${download ? 'download' : ''}`}
        >
          <span className='absolute inset-0 origin-bottom scale-y-0 bg-[#ff6fb5] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100' />
          <span className='relative text-[11px] uppercase tracking-[0.22em] text-neutral-400 transition-[color,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:text-neutral-900'>
            {label}
          </span>
          <span className='relative truncate text-base transition-[color,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-7 group-hover:text-neutral-900'>
            {value}
          </span>
          <ArrowCircle
            to={download ? 'down' : 'out'}
            className='relative transition-[color,background-color,border-color,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-5 group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-[#ff6fb5]'
          />
        </a>
      </li>
    ))}
  </ul>
);

export default ContactLinks;
