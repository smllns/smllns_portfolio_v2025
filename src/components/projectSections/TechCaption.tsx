import React from 'react';

type TechCaptionProps = {
  captionRef: React.Ref<HTMLDivElement>;
  place?: string;
  title?: string;
  description?: string;
  nameColor: string;
};

// What the picked tool does, under a line of its own. Desktop only, phones read it in the drawer
const TechCaption = ({
  captionRef,
  place,
  title = '',
  description,
  nameColor,
}: TechCaptionProps) => (
  <div className='relative hidden md:block'>
    <div
      data-tech-line
      className='absolute inset-x-0 top-0 h-px bg-neutral-100'
    />
    <div
      ref={captionRef}
      className='grid min-h-[120px] grid-cols-[minmax(0,420px)_minmax(0,1fr)] items-center gap-x-10 pt-5 text-neutral-100'
    >
      <div>
        <p className='text-xs uppercase tracking-widest text-neutral-400'>
          {place}
        </p>
        <p
          className={`mt-2 font-holtwood uppercase leading-tight wrap-anywhere ${
            // long names step down a size so they fit the column
            title.length > 12
              ? 'text-[clamp(22px,2.2vw,30px)]'
              : 'text-[clamp(28px,3vw,40px)]'
          }`}
          style={{ color: nameColor }}
        >
          {title}
        </p>
      </div>
      <p className='max-w-[680px] text-lg leading-relaxed text-neutral-300 lg:text-xl'>
        {description}
      </p>
    </div>
  </div>
);

export default TechCaption;
