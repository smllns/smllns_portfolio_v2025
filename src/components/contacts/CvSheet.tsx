import React from 'react';
import Image from 'next/image';
import { JOBS, SKILLS } from '@/lib/cvInfo';
import PdfStamp from './PdfStamp';

// CV on a tilted sheet, with a pink stamp to download the PDF; wide screens only (phones get CvShort)
const CvSheet = () => (
  <div data-reveal-sheet className='hidden lg:block'>
    <article className='relative rotate-1 rounded-md bg-[#fbfaf7] px-6 pt-10 pb-8 text-xs leading-[1.45] text-neutral-900 shadow-[0_40px_90px_rgba(0,0,0,0.5)] sm:px-10'>
      <PdfStamp />
      <header className='mb-6 flex items-center gap-3.5 pr-16 lg:pl-[42%]'>
        <Image
          src='/about/me.webp'
          alt=''
          width={104}
          height={104}
          className='size-13 shrink-0 rounded-full object-cover'
        />
        <div>
          <p className='text-[15px] font-medium'>Mariia Smolianskaia</p>
          <p className='text-neutral-500'>
            Frontend Developer · Sofia, Bulgaria
          </p>
        </div>
      </header>
      <h3 className='mb-2.5 border-b border-dotted border-neutral-400 pb-1.5 text-[10px] font-medium uppercase tracking-[0.2em]'>
        Experience
      </h3>
      <div className='grid gap-x-7 gap-y-4 md:grid-cols-2'>
        {JOBS.map((job) => (
          <div key={job.company}>
            <p className='flex items-start justify-between gap-3'>
              <span>
                <b className='block text-[13px] font-semibold'>{job.company}</b>
                <span className='text-neutral-500'>Frontend Developer</span>
              </span>
              <span className='mt-px rounded-full bg-[#ff6fb5]/15 px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-[#b0306f] tabular-nums'>
                {job.when}
              </span>
            </p>
            <ul className='mt-1 list-disc pl-4 text-neutral-700'>
              {job.did.map((line) => (
                <li key={line} className='my-px'>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className='mt-4 border-t border-dotted border-neutral-400 pt-2.5 text-neutral-600'>
        {SKILLS}
      </p>
    </article>
  </div>
);

export default CvSheet;
