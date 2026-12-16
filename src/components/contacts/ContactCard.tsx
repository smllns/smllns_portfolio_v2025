import React from 'react';
import { CONTACTS } from '@/lib/cvInfo';

const BACK = [
  ['Stack', 'React, Next.js, TypeScript, GSAP'],
  ['Speaks', 'English, Russian, Spanish'],
  ['Open to', 'Frontend and UI roles, remote or in Sofia'],
];

// pink business card; on hover it flips
const ContactCard = ({ className = '' }: { className?: string }) => (
  <div className={`group aspect-[1.6] perspective-[1600px] ${className}`}>
    <div className='relative size-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] transform-3d group-hover:rotate-y-180'>
      <div className='absolute inset-0 flex flex-col justify-between rounded-2xl bg-[#ff6fb5] p-6 text-neutral-900 shadow-[0_30px_70px_rgba(0,0,0,0.45)] backface-hidden'>
        <div>
          <p className='font-holtwood text-2xl leading-none uppercase'>
            Mariia
            <br />
            Smolianskaia
          </p>
          <p className='mt-2.5 text-xs font-medium uppercase tracking-[0.16em]'>
            Frontend &amp; UI engineer
          </p>
        </div>
        <p className='grid gap-0.5 text-sm font-medium'>
          <span>{CONTACTS.email}</span>
          <span>Sofia, Bulgaria</span>
        </p>
      </div>
      <div className='absolute inset-0 flex rotate-y-180 flex-col justify-center rounded-2xl bg-[#262626] px-6 text-[15px] leading-snug text-neutral-100 shadow-[0_30px_70px_rgba(0,0,0,0.45)] backface-hidden'>
        {BACK.map(([title, text]) => (
          <p
            key={title}
            className='grid grid-cols-[78px_1fr] gap-3 border-t border-neutral-100/10 py-3 first:border-t-0'
          >
            <span className='pt-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#ff6fb5]'>
              {title}
            </span>
            <span>{text}</span>
          </p>
        ))}
      </div>
    </div>
  </div>
);

export default ContactCard;
