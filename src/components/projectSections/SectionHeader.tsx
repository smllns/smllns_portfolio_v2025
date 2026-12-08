import React from 'react';

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  note?: string;
  // light sections get dark text, dark ones light
  tone: 'light' | 'dark';
  className?: string;
  titleRef?: React.Ref<HTMLDivElement>;
  noteRef?: React.Ref<HTMLParagraphElement>;
};

// A section's opening: a small label and the title on the left, a short note on the right
const SectionHeader = ({
  eyebrow,
  title,
  note,
  tone,
  className = '',
  titleRef,
  noteRef,
}: SectionHeaderProps) => {
  const dark = tone === 'dark';
  const muted = dark ? 'text-neutral-400' : 'text-neutral-600';
  return (
    <header
      className={`flex w-full flex-col gap-5 md:flex-row md:items-end md:justify-between ${
        dark ? 'text-neutral-100' : ''
      } ${className}`}
    >
      <div ref={titleRef} className='flex flex-col gap-4'>
        <p
          data-heading-eyebrow
          className={`text-xs uppercase tracking-[0.25em] ${muted}`}
        >
          {eyebrow}
        </p>
        <h2
          data-heading-title
          className='font-holtwood text-4xl uppercase leading-tight sm:text-6xl md:text-5xl xl:text-6xl'
        >
          {title}
        </h2>
      </div>
      {note && (
        <p
          ref={noteRef}
          data-heading-note
          className={`max-w-xs text-sm leading-relaxed ${muted}`}
        >
          {note}
        </p>
      )}
    </header>
  );
};

export default SectionHeader;
