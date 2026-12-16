import { ArrowUpRight } from 'lucide-react';
import React from 'react';

type LiveLinkProps = {
  href: string;
  label?: string;
  text: string;
  // which hover note the custom cursor shows
  cursorClass?: 'livevers' | 'codelink';
  className?: string;
};

// link to the project's live version, under its name
const LiveLink = ({
  href,
  label = 'Live Version',
  text,
  cursorClass = 'livevers',
  className = '',
}: LiveLinkProps) => (
  <a
    href={href}
    target='_blank'
    rel='noopener noreferrer'
    className={`flex flex-col items-start justify-start cursor-pointer group ${cursorClass} ${className}`}
  >
    <p className='opacity-40'>{label}</p>
    <div className='flex flex-row gap-2 items-center relative'>
      <p className='text-lg group-hover:text-xl group-hover:font-bold transition-all font-normal duration-200'>
        {text}
      </p>
      <ArrowUpRight className='transition-all duration-200 group-hover:text-pink-300' />
      <div className='absolute bottom-0 left-0 w-full h-px bg-current opacity-40 group-hover:bg-pink-300 group-hover:opacity-100 transition-all duration-200' />
    </div>
  </a>
);

export default LiveLink;
