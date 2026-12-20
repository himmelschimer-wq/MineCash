import React from 'react';
import SlideInText from './SlideInText';

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
}) {
  const alignment =
    align === 'left'
      ? 'items-start text-left'
      : 'items-center text-center mx-auto';

  return (
    <div className={`flex flex-col max-w-3xl mb-8 md:mb-10 ${alignment}`}>
      {eyebrow && (
        <SlideInText direction="left" delay={0.04}>
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#102B1B]/70 border border-[#00C878]/35 font-mono-tech text-[11px] uppercase tracking-[0.25em] text-[#B6FF5C] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00C878] animate-pulse" />
            {eyebrow}
          </span>
        </SlideInText>
      )}

      <SlideInText direction="right" delay={0.12} distance={48} as="h2" className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wide text-[#F3F7F2] leading-[0.95]">
        {title}{' '}
        {highlight && <span className="emerald-gradient-text">{highlight}</span>}
      </SlideInText>

      {description && (
        <SlideInText direction="left" delay={0.2} distance={36} as="p" className="mt-4 text-sm sm:text-base md:text-lg text-[#9AA89E] leading-relaxed">
          {description}
        </SlideInText>
      )}
    </div>
  );
}
