// 404 page
'use client';

import { useEffect, useState } from 'react';
import Flower from '@/components/Flower';
import AnimatedButton from '@/components/AnimatedButton';
import { FlowerConfig } from '@/components/sections/HeroSection';
import { generateMeadow } from '@/helpers/generateMeadow';

export default function NotFound() {
  const [flowers, setFlowers] = useState<FlowerConfig[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setFlowers(generateMeadow());
    const timer = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main
      className='relative flex flex-col items-center justify-center w-screen h-dvh overflow-hidden bg-neutral-900 transition-opacity duration-500'
      style={{ opacity: ready ? 1 : 0 }}
    >
      {flowers.map((f, i) => (
        <div
          key={f.id}
          className='absolute'
          style={{
            left: `${f.x}px`,
            top: `${f.y}px`,
            transform: 'translate(-50%, -50%)',
            zIndex: i,
            filter: 'brightness(0.9)',
          }}
        >
          <Flower variant={f.variant} size={f.size} delay={f.delay} />
        </div>
      ))}

      <div className='relative z-200 flex flex-col items-center px-6 min-[320px]:-mt-40 sm:-mt-32 pointer-events-none'>
        <h1 className='font-holtwood text-white leading-none min-[320px]:text-[28vw] sm:text-[12rem] select-none'>
          404
        </h1>
        <p className='mt-4 text-center text-balance text-white font-holtwood min-[320px]:text-base sm:text-2xl uppercase'>
          Nothing has grown here yet
        </p>
        <p className='mt-2 text-center text-neutral-400 text-sm'>
          (but the flowers are still touchable)
        </p>
        <div className='mt-8 rounded-full bg-neutral-100 pointer-events-auto'>
          <AnimatedButton text='←' />
        </div>
      </div>
    </main>
  );
}
