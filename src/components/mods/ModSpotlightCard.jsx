import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import TiltGlossCard from '../common/TiltGlossCard';

export default function ModSpotlightCard({ mods, onSelectMod }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef(null);
  const lastWheelRef = useRef(0);
  const touchStartX = useRef(null);

  // Clamp index if category filter shrinks mods list
  const safeIndex = activeIndex < mods.length ? activeIndex : 0;
  const mod = mods[safeIndex];

  useEffect(() => {
    if (paused || mods.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % mods.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, mods.length]);

  // Allow mouse wheel / trackpad scroll over the card to step through slides
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mods.length <= 1) return undefined;

    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) < 8) return;
      const goingDown = e.deltaY > 0;
      const atLast = safeIndex >= mods.length - 1;
      const atFirst = safeIndex <= 0;

      // Release scroll to the page once at the first/last slide
      if ((goingDown && atLast) || (!goingDown && atFirst)) {
        return;
      }

      e.preventDefault();
      const now = performance.now();
      if (now - lastWheelRef.current < 320) return;
      lastWheelRef.current = now;

      setActiveIndex((prev) => {
        const next = goingDown ? prev + 1 : prev - 1;
        return Math.max(0, Math.min(mods.length - 1, next));
      });
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [mods.length, safeIndex]);

  if (!mod) return null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    setActiveIndex((prev) =>
      dx < 0 ? (prev + 1) % mods.length : (prev - 1 + mods.length) % mods.length
    );
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative max-w-4xl mx-auto mb-8 md:px-6"
    >
      <TiltGlossCard
        maxTilt={6}
        className="rounded-3xl bg-gradient-to-br from-[#16281F]/90 via-[#0C1A13]/92 to-[#07110C]/95 backdrop-blur-2xl border border-[#00C878]/35 shadow-[0_32px_90px_rgba(0,0,0,0.78),0_0_50px_rgba(0,200,120,0.18),inset_0_1.5px_0_rgba(255,255,255,0.2)] p-5 sm:p-8 md:py-10 md:pr-12 md:pl-0 flex flex-col md:flex-row items-center gap-5 md:gap-8"
      >
        {/* Left Overlapping Artwork Tile (elevated in 3D space) */}
        <div
          className="w-full md:w-[270px] lg:w-[300px] shrink-0 md:-ml-12"
          style={{ transform: 'translateZ(28px)' }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => onSelectMod(mod)}
              className="relative aspect-square w-full max-w-[190px] sm:max-w-[230px] md:max-w-none mx-auto rounded-2xl overflow-hidden cursor-pointer border border-[#B6FF5C]/40 shadow-[0_20px_50px_rgba(0,200,120,0.3)] group"
            >
              <img
                src={mod.image}
                alt={mod.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#00C878]/35 via-transparent to-[#B6FF5C]/15 pointer-events-none" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#050B08]/85 border border-[#00C878]/45 font-mono-tech text-[10px] tracking-wider text-[#B6FF5C] uppercase">
                {mod.badge}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Content */}
        <div className="flex-1 min-w-0 text-center md:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono-tech text-xs tracking-[0.18em] text-[#00C878] uppercase">
                {mod.category}
              </p>

              <h3 className="mt-2 font-display text-4xl sm:text-5xl tracking-wide text-[#F3F7F2] leading-none">
                {mod.name}
              </h3>

              <p className="mt-3.5 text-sm sm:text-base text-[#9AA89E] leading-relaxed max-w-md mx-auto md:mx-0">
                {mod.shortDescription}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectMod(mod)}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#00C878] to-[#B6FF5C] text-[#050B08] font-heading font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_10px_30px_rgba(0,200,120,0.45)] hover:shadow-[0_14px_38px_rgba(182,255,92,0.55)] hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Price in bottom corner */}
                <span className="px-4 py-1.5 rounded-full bg-[#050B08]/80 border border-[#00C878]/40 font-mono-tech font-bold text-sm text-[#B6FF5C] shadow-[0_0_20px_rgba(0,200,120,0.2)]">
                  {mod.price}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Vertical Pagination Dots on Right Edge */}
        {mods.length > 1 && (
          <div
            aria-label="Mod Spotlight Pagination"
            className="flex md:flex-col items-center justify-center gap-2 md:pl-2"
          >
            {mods.map((item, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show ${item.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-7 h-2.5 md:w-2.5 md:h-7 bg-gradient-to-b from-[#B6FF5C] to-[#00C878] shadow-[0_0_12px_rgba(182,255,92,0.7)]'
                      : 'w-2.5 h-2.5 bg-[#9AA89E]/35 hover:bg-[#00C878]/70'
                  }`}
                />
              );
            })}
          </div>
        )}
      </TiltGlossCard>
    </div>
  );
}
