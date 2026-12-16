import React from 'react';
import { JOBS } from '@/lib/cvInfo';
import PdfStamp from './PdfStamp';

// phone version of CV: companies, dates and main stack, plus the PDF stamp
const CvShort = () => (
  <div data-reveal-sheet className='lg:hidden'>
    <article className='relative -rotate-1 rounded-md bg-[#fbfaf7] px-5 pt-5 pb-4 text-neutral-900 shadow-[0_24px_60px_rgba(0,0,0,0.45)]'>
      <PdfStamp />
      <h3 className='border-b border-dotted border-neutral-400 pb-1.5 text-[10px] font-medium uppercase tracking-[0.2em]'>
        Experience · 4+ years
      </h3>
      <ul>
        {JOBS.map((job) => (
          <li
            key={job.company}
            className='flex items-baseline justify-between gap-2.5 border-b border-dotted border-neutral-300 py-2 text-[13.5px] last:border-b-0'
          >
            <b className='font-semibold'>{job.company}</b>
            <span className='rounded-full bg-[#ff6fb5]/15 px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-[#b0306f] tabular-nums'>
              {job.when}
            </span>
          </li>
        ))}
      </ul>
      <p className='mt-2.5 text-xs text-neutral-500'>
        React, Next.js, TypeScript, Tailwind CSS, GSAP and more
      </p>
    </article>
  </div>
);

export default CvShort;
