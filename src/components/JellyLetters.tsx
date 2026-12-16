'use client';

import React, { useState } from 'react';
import { wobbler } from '@/helpers/garden/letters';

// letters that wobble like jelly and turn pink on hover
export default function JellyLetters({
  lines,
  spread = false,
}: {
  lines: string[];
  spread?: boolean;
}) {
  // made once, so each letter remembers its wobble between hovers
  const [onLetter] = useState(() => wobbler('.jelly-letter'));

  return (
    <span
      aria-hidden
      onPointerOver={(e) => onLetter(e.nativeEvent)}
      className='contents'
    >
      {lines.map((line, l) => (
        <React.Fragment key={l}>
          {l > 0 && <br />}
          {line.split(' ').map((word, w) => (
            <React.Fragment key={w}>
              {w > 0 && ' '}
              <span
                className={
                  spread ? 'contents' : 'inline-block whitespace-nowrap'
                }
              >
                {[...word].map((c, i) => (
                  <span key={i} className='jelly-letter'>
                    {c}
                  </span>
                ))}
              </span>
            </React.Fragment>
          ))}
        </React.Fragment>
      ))}
    </span>
  );
}
