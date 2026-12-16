// page scrolling: the body on a phone, Lenis on desktop

// back to the top, smoothly
export const scrollToTop = () => {
  if (document.body.scrollTop > 0)
    document.body.scrollTo({ top: 0, behavior: 'smooth' });
  else if (window.lenis) window.lenis.scrollTo(0, { duration: 1.2 });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
};

// to the top at once
export const jumpToTop = () => {
  window.lenis?.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
  document.body.scrollTop = 0;
};

// smoothly down to a section
export const scrollToSection = (section: HTMLElement) => {
  const windowScrolls =
    document.documentElement.scrollHeight > window.innerHeight + 1;
  if (window.lenis && windowScrolls)
    window.lenis.scrollTo(section, { duration: 1.4 });
  else section.scrollIntoView({ behavior: 'smooth' });
};
