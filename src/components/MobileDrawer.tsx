'use client';
import { useDrawerAnimation } from '@/hooks/useDrawerAnimation';
import { useDrawerLock } from '@/hooks/useDrawerLock';
import { useCallback, useEffect, useRef, useState } from 'react';

type DrawerTool = { title: string; description: string; place: string };

export default function MobileDrawer({
  isDrawerOpen,
  setIsDrawerOpen,
  tool,
  nameColor,
  compact = false,
}: {
  isDrawerOpen: boolean;
  setIsDrawerOpen: (v: boolean) => void;
  tool: DrawerTool | null;
  nameColor: string;
  compact?: boolean;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  // mount the drawer only once it has been opened
  useEffect(() => {
    if (isDrawerOpen) {
      setIsMounted(true);
    }
  }, [isDrawerOpen]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isDrawerOpen, isMounted, setIsDrawerOpen]);

  useDrawerAnimation(isDrawerOpen, isMounted, overlayRef, drawerRef);
  const close = useCallback(() => setIsDrawerOpen(false), [setIsDrawerOpen]);
  useDrawerLock(isDrawerOpen && isMounted, overlayRef, close);

  if (!isMounted || !tool) return null;

  return (
    <div
      ref={overlayRef}
      data-lenis-prevent
      className='invisible fixed inset-0 z-50 bg-black/60 opacity-0 md:hidden'
      onClick={close}
    >
      <div
        ref={drawerRef}
        role='dialog'
        aria-modal='true'
        aria-labelledby='tech-drawer-title'
        className='invisible absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-neutral-700 bg-neutral-900 px-5 pt-3 pb-[max(40px,env(safe-area-inset-bottom))] text-neutral-100'
        onClick={(e) => e.stopPropagation()}
      >
        <div className='mx-auto h-1 w-10 rounded-full bg-neutral-600' />

        <div className='mt-5 flex items-start justify-between gap-4'>
          <div className='min-w-0'>
            <p className='text-xs uppercase tracking-widest text-neutral-400'>
              {tool.place}
            </p>
            <h3
              id='tech-drawer-title'
              className={`mt-2 font-holtwood uppercase leading-tight wrap-anywhere ${
                // long names step down a size so they don't break mid-word
                compact
                  ? 'text-lg'
                  : tool.title.length > 12
                    ? 'text-xl'
                    : 'text-3xl'
              }`}
              style={{ color: nameColor }}
            >
              {tool.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            onClick={() => setIsDrawerOpen(false)}
            className='grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-neutral-600 transition-[border-color] duration-200 hover:border-neutral-100'
            aria-label='Close'
          >
            <svg
              viewBox='0 0 16 16'
              className='size-4'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
              strokeLinecap='round'
              aria-hidden
            >
              <path d='M3 3l10 10M13 3L3 13' />
            </svg>
          </button>
        </div>

        <div className='my-5 h-px bg-neutral-700' />

        <p className='text-base leading-relaxed text-neutral-300'>
          {tool.description}
        </p>
      </div>
    </div>
  );
}
