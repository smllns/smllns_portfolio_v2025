// the facts in about section
import React from 'react';

interface AboutFact {
  label: string;
  value: React.ReactNode;
  more?: string;
}

export const ABOUT_FACTS: AboutFact[] = [
  { label: 'Based in', value: 'Sofia, Bulgaria' },
  {
    label: 'Experience',
    value: '4+ years',
    more: 'as a software engineer, in diverse fields',
  },
  { label: 'Core stack', value: 'React, Next.js, TypeScript, Tailwind CSS' },
  {
    label: 'Hobbies',
    value: (
      <>
        <a
          href='https://www.goodreads.com/user/show/179076193-mariia-s'
          target='_blank'
          rel='noopener noreferrer'
          className='about-link read'
        >
          Reading
        </a>
        ,{' '}
        <a
          href='https://letterboxd.com/smllns/'
          target='_blank'
          rel='noopener noreferrer'
          className='about-link watch'
        >
          watching movies
        </a>{' '}
        and traveling
      </>
    ),
  },
];
