'use client';

import { useEffect } from 'react';

// the first-visit loader screen shows on every page, but only home and project pages clear it;
// anywhere else (404, a page opened directly) this removes it at once
export default function BootCoverGuard() {
  useEffect(() => {
    if (!document.querySelector('[data-loader]')) document.documentElement.classList.remove('first-visit');
  }, []);
  return null;
}
