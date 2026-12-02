// project pictures opened large, over the page
'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import { useLightboxAnimation } from '@/hooks/useLightboxAnimation';
import { useLightboxControls } from '@/hooks/useLightboxControls';

export default function ImageLightbox({
  pics,
  openIndex,
  onClose,
}: {
  pics: string[];
  openIndex: number | null;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const isOpen = openIndex !== null;

  // mounted on opening, kept until it has animated out
  useEffect(() => {
    if (openIndex !== null) {
      setIndex(openIndex);
      setShown(true);
    }
  }, [openIndex]);

  const onClosed = useCallback(() => setShown(false), []);
  useLightboxAnimation(isOpen && shown, overlayRef, frameRef, onClosed);

  const step = useCallback(
    (by: number) => setIndex((i) => (i + by + pics.length) % pics.length),
    [pics.length],
  );

  useLightboxControls(isOpen, onClose, step);

  if (!shown) return null;

  // the round light buttons: arrows either side, the cross in the corner
  const round =
    'absolute grid place-items-center w-12 h-12 rounded-full bg-neutral-100 text-neutral-900 font-holtwood text-xl cursor-pointer hover:scale-110 transition-transform duration-300';
  const arrow = `${round} top-1/2 -translate-y-1/2 z-10`;

  // on the body, clear of the section's clipping and transforms
  return createPortal(
    <div
      ref={overlayRef}
      className='fixed inset-0 z-60 flex items-center justify-center bg-black/80 backdrop-blur-sm opacity-0'
      onClick={onClose}
      role='dialog'
      aria-modal='true'
      aria-label='Project image'
    >
      <div
        ref={frameRef}
        className='relative min-[320px]:w-[92vw] md:w-[80vw] max-w-6xl max-h-[85dvh] aspect-16/10 rounded-2xl overflow-hidden shadow-2xl opacity-0'
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={pics[index]}
          alt={`project image ${index + 1}`}
          fill
          sizes='90vw'
          className='object-contain bg-neutral-900'
        />
        {pics.length > 1 && (
          <>
            <button
              className={`${arrow} left-3`}
              onClick={() => step(-1)}
              aria-label='Previous image'
            >
              ←
            </button>
            <button
              className={`${arrow} right-3`}
              onClick={() => step(1)}
              aria-label='Next image'
            >
              →
            </button>
            <span className='absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-neutral-900/70 text-neutral-100 text-sm'>
              {index + 1} / {pics.length}
            </span>
          </>
        )}
      </div>
      <button
        className={`${round} top-5 right-5`}
        onClick={onClose}
        aria-label='Close'
      >
        ×
      </button>
    </div>,
    document.body,
  );
}
