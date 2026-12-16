'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useWrapperParallax } from '@/hooks/useWrapperParallax';
import { useFlowerPortrait } from '@/hooks/useFlowerPortrait';
import { useAboutReveal } from '@/hooks/useAboutReveal';
import { ABOUT_FACTS } from '@/lib/aboutInfo';

// about: a greeting, four facts and a portrait drawn in grey flowers (hooks/useAboutReveal)
// the portrait keeps an empty square that takes the pointer; the flowers are drawn on a canvas around it
export default function AboutSection() {
  const aboutSectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);

  const [triggerEl, setTriggerEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (aboutSectionRef.current) {
      setTriggerEl(aboutSectionRef.current);
    }
  }, [aboutSectionRef]);

  useWrapperParallax(wrapperRef, triggerEl);
  const showPortrait = useFlowerPortrait(
    aboutSectionRef,
    canvasRef,
    slotRef,
    '/about/me.webp',
  );
  useAboutReveal(aboutSectionRef, showPortrait);

  return (
    <div id='about' ref={aboutSectionRef} className='relative overflow-hidden'>
      <div ref={wrapperRef} className='about will-change-transform'>
        <canvas ref={canvasRef} className='about-canvas' aria-hidden />
        <div className='about-words'>
          <p className='about-eyebrow' data-about-eyebrow>
            Quick facts
          </p>
          <h2 className='about-hello font-holtwood' data-about-hello>
            Hi, I&apos;m
            <br />
            Mariia
          </h2>
          <dl className='about-facts'>
            {ABOUT_FACTS.map(({ label, value, more }) => (
              <div key={label} className='about-fact' data-about-fact>
                <dt>{label}</dt>
                <dd>
                  {value}
                  {more && <small>{more}</small>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className='about-portrait'>
          <div
            ref={slotRef}
            className='about-slot'
            data-about-portrait
            role='img'
            aria-label='Mariia Smolianskaia, a portrait made of flowers'
          />
          <figcaption className='about-tag'>
            <span className='about-tag-rule' data-about-tag-rule />
            <span className='about-tag-words'>
              <span data-about-tag-words>Frontend &amp; UI engineer</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
