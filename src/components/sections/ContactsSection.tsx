'use client';

import React, { useRef } from 'react';
import { useSectionUnfold } from '@/hooks/useSectionUnfold';
import { useContactsReveal } from '@/hooks/useContactsReveal';
import ContactCard from '../contacts/ContactCard';
import CvSheet from '../contacts/CvSheet';
import CvShort from '../contacts/CvShort';
import ContactLinks from '../contacts/ContactLinks';
import Footer from '../Footer';
import JellyLetters from '../JellyLetters';

// last home section: contacts, CV and card; it rises as a dark dome over the projects
// (hooks/useSectionUnfold), then its content comes in (hooks/useContactsReveal)
export default function ContactsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  useSectionUnfold(sectionRef, 'dome');
  useContactsReveal(sectionRef);

  return (
    <div id='contacts' className='bg-neutral-100'>
      <div
        ref={sectionRef}
        className='relative bg-neutral-900 text-neutral-100'
      >
        <div className='grid min-h-dvh content-between gap-[5vw] px-[clamp(16px,6.5vw,96px)] pt-[6vh] pb-[5vh] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:content-center lg:items-center lg:py-[4vh]'>
          <div className='flex flex-col gap-6'>
            <p
              data-reveal-eyebrow
              className='text-xs uppercase tracking-[0.25em] text-neutral-400'
            >
              Say hello
            </p>
            <h2
              aria-label="Let's work together"
              data-reveal-hello
              className='font-holtwood text-[clamp(40px,4.4vw,68px)] leading-none uppercase'
            >
              <JellyLetters lines={["Let's work", 'together']} />
            </h2>
            <p
              data-reveal-lead
              className='max-w-sm text-base leading-relaxed text-neutral-300'
            >
              Frontend and UI engineer with 4+ years of React, TypeScript and
              Next.js. {/* not on phones, which get the short CV */}
              <span className='hidden lg:inline'>
                Here is everything I have done so far.
              </span>
            </p>
            <ContactLinks />
          </div>

          <div className='relative mt-2 lg:mt-0 lg:pt-20'>
            <div
              data-reveal-card
              className='z-10 hidden w-[min(350px,88%)] lg:absolute lg:-top-12 lg:-left-14 lg:block'
            >
              <ContactCard className='-rotate-6 transition-[rotate,translate] duration-600 hover:-rotate-2 hover:-translate-y-1.5' />
            </div>
            <CvSheet />
            <CvShort />
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
