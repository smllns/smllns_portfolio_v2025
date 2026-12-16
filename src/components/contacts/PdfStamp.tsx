import React from 'react';
import { CV_FILE } from '@/lib/cvInfo';
import ArrowIcon from '../ArrowIcon';

// pink stamp that downloads CV; straightens and grows a little on hover
const PdfStamp = () => (
  <span
    data-reveal-stamp
    className='absolute -top-7 -right-3 z-10 sm:-right-6 lg:-top-5'
  >
    <a
      href={CV_FILE}
      download
      aria-label='Download the CV'
      className='download grid size-[72px] lg:size-[88px] -rotate-12 place-items-center rounded-full bg-[#ff6fb5] text-neutral-900 shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition-[scale,rotate] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:rotate-0'
    >
      <span className='flex flex-col items-center font-holtwood text-[13px] leading-none uppercase'>
        PDF
        <ArrowIcon className='mt-1 rotate-90' />
      </span>
    </a>
  </span>
);

export default PdfStamp;
