'use client';

import { useRef, useState } from 'react';
import MobileDrawer from '@/components/MobileDrawer';
import RoundArrowButton from '@/components/RoundArrowButton';
import { useFirstVisit } from '@/hooks/useFirstVisit';
import { useHeroGarden } from '@/hooks/useHeroGarden';
import { useArrowAway } from '@/hooks/useArrowAway';
import { scrollToSection } from '@/helpers/scrollPage';
import { FLOWERS } from '@/lib/flowers';
import { MEANINGS } from '@/lib/flowerMeanings';
import { handFont } from '@/lib/handFont';

// home first screen: name, and a flower on a plate to plant anywhere on the page
export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const firstVisit = useFirstVisit();
  const [arrowShown, setArrowShown] = useState(false);
  const [flower, setFlower] = useState<number | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // the button at the foot steps in once the words are up
  useHeroGarden(heroRef, firstVisit, () => setArrowShown(true), setFlower);
  useArrowAway(arrowRef, '[data-about-hello]');

  // what the flower means: a card on hover, or a drawer on a phone tap
  const name = flower === null ? '' : FLOWERS[flower].name;
  const meaning = flower === null ? null : MEANINGS[name];
  const openDrawer = () => {
    if (window.innerWidth < 768) setDrawerOpen(true);
  };
  // the card opens below the name where there's room for it, otherwise above, over the flower
  const placeCard = () => {
    const hero = heroRef.current;
    const tag = hero?.querySelector('.garden-tag');
    const card = hero?.querySelector<HTMLElement>('.garden-card');
    if (!hero || !tag || !card) return;
    const room =
      hero.getBoundingClientRect().bottom - tag.getBoundingClientRect().bottom;
    hero.classList.toggle('card-up', room < card.offsetHeight + 28);
  };

  const toNext = () => {
    const below = heroRef.current?.nextElementSibling as HTMLElement | null;
    if (below) scrollToSection(below);
  };

  return (
    <>
      {/* outside the hero, so a tap on the backdrop only closes it; before it, so the arrow still scrolls to the
          hero's next sibling */}
      <MobileDrawer
        isDrawerOpen={drawerOpen}
        setIsDrawerOpen={setDrawerOpen}
        tool={
          meaning && {
            place: name,
            title: meaning.means,
            description: `${meaning.about} Give it ${meaning.give}.`,
          }
        }
        nameColor='#ff6fb5'
        compact
      />
      <section
        ref={heroRef}
        className={`garden ${handFont.variable}`}
        data-loader
      >
        <div className='garden-left'>
          <p className='garden-eyebrow' data-letters>
            Portfolio · 2026
          </p>
          <p className='garden-role' data-letters>
            Frontend developer
          </p>
          <h1 className='garden-name' aria-label='Mariia Smolianskaia'>
            <span className='line' data-letters>
              Mariia
            </span>
            <span className='line' data-letters>
              Smolianskaia
            </span>
          </h1>
          <p className='garden-hint' data-letters='words'>
            (click anywhere to plant a flower, or pull one off the plate)
          </p>
        </div>

        <div className='garden-count'>
          <b className='empty' data-letters>
            0
          </b>
          <span data-letters>planted</span>
        </div>
        <div className='garden-acts'>
          <button type='button' className='bunch'>
            <span aria-hidden>+</span>Plant a bunch
          </button>
          <button type='button' className='clear' disabled>
            <span aria-hidden>×</span>Clear
          </button>
        </div>

        <div className='garden-plate' />
        <div className='garden-tag'>
          <button
            type='button'
            className='garden-flower'
            onClick={openDrawer}
            onPointerEnter={placeCard}
            onFocus={placeCard}
            aria-describedby='garden-card'
          >
            <span className='garden-flower-name' />
          </button>
          <i data-letters>Specimen</i>
        </div>
        {meaning && (
          <div id='garden-card' className='garden-card' role='tooltip'>
            <p className='garden-card-name'>{name}</p>
            <p className='garden-card-means'>{meaning.means}</p>
            <p className='garden-card-about'>{meaning.about}</p>
            <p className='garden-card-give'>Give it {meaning.give}</p>
          </div>
        )}
        <p className='garden-desk'>
          <span className='long' data-letters='words'>
            This one lives on my desk, made of LEGO. I look at it every time
            I&apos;m stuck on something.
          </span>
          <span className='short' data-letters='words'>
            this one lives on my desk, in LEGO
          </span>
          <svg
            className='long'
            viewBox='0 0 110 90'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            aria-hidden
          >
            <path d='M8 10 C 50 6, 80 30, 96 76' pathLength={1} />
            <path d='M84 66 L96 78 L100 62' pathLength={1} />
          </svg>
          <svg
            className='short'
            viewBox='0 0 50 90'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.6'
            strokeLinecap='round'
            strokeLinejoin='round'
            aria-hidden
          >
            <path d='M36 86 C 50 60, 44 22, 10 8' pathLength={1} />
            <path d='M16.1 15.9 L10 8 L19.9 6.7' pathLength={1} />
          </svg>
        </p>

        {/* the button animates in by itself; its holder scrolls away (hooks/useArrowAway) */}
        <div ref={arrowRef} className='garden-down'>
          <RoundArrowButton
            direction='down'
            color='#ff6fb5'
            quiet
            shown={arrowShown}
            onClick={toNext}
            aria-label='Scroll to the next section'
          />
        </div>

        <div className='garden-tagat tag-pill' aria-hidden>
          <span className='verb' />
          <span className='who' />
        </div>
      </section>
    </>
  );
}
