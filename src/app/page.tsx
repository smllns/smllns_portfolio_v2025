'use client';
import { useEffect } from 'react';
import LenisWrapper from '@/components/LenisWrapper';
import AboutSection from '@/components/sections/AboutSection';
import ContactsSection from '@/components/sections/ContactsSection';
import HeroSection from '@/components/sections/HeroSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import { scrollToSection } from '@/helpers/scrollPage';

export default function Home() {
  // opened with ?to=about and so on (from the 404 page): slide down to that section once the page has settled.
  useEffect(() => {
    const to = new URLSearchParams(location.search).get('to');
    const section = to && document.getElementById(to);
    if (!section) return;
    const timer = setTimeout(() => {
      history.replaceState(null, '', '/');
      scrollToSection(section);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LenisWrapper>
      <main className='min-h-dvh overflow-clip w-screen relative bg-neutral-900'>
        <HeroSection />
        <AboutSection />
        <PortfolioSection />
        <ContactsSection />
      </main>
    </LenisWrapper>
  );
}
