import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ModCardContent } from './ModCard';
import ParticleBackground from '../common/ParticleBackground';

/**
 * Fanned V-shape 3D card deck inspired by the reference UI:
 * center card upright in front, adjacent cards fanned out left/right at ±11deg / ±19deg.
 * Switchable via scroll wheel, ArrowLeft/ArrowRight keys, side arrow buttons, or touch swipe.
 */
export default function ModScene({ mods, onSelectMod }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const deckRef = useRef(null);
  const lastWheelRef = useRef(0);
  const touchStartX = useRef(null);

  const total = mods.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Keyboard ArrowLeft / ArrowRight support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev]);

  // Mouse wheel / trackpad scroll over the V-deck
  useEffect(() => {
    const el = deckRef.current;
    if (!el || total <= 1) return undefined;

    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) < 8 && Math.abs(e.deltaX) < 8) return;
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheelRef.current < 260) return;
      lastWheelRef.current = now;

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (delta > 0) goNext();
      else goPrev();
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [goNext, goPrev, total]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 36) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  // Compute shortest circular offset from activeIndex in [-total/2, +total/2]
  const getOffset = (idx) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div
      ref={deckRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[460px] sm:h-[500px] flex items-center justify-center overflow-hidden select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Subtle ambient particles behind the V-deck */}
      <ParticleBackground count={18} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-[#00C878]/14 blur-[110px]"
      />

      {/* Left Arrow Button */}
      <button
        type="button"
        aria-label="Previous Mod Card"
        onClick={goPrev}
        className="absolute left-2 sm:left-6 lg:left-12 z-40 p-3 rounded-full bg-[#0A1510]/85 backdrop-blur-md border border-[#00C878]/40 text-[#F3F7F2] hover:border-[#B6FF5C] hover:text-[#B6FF5C] hover:scale-110 transition-all cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right Arrow Button */}
      <button
        type="button"
        aria-label="Next Mod Card"
        onClick={goNext}
        className="absolute right-2 sm:right-6 lg:right-12 z-40 p-3 rounded-full bg-[#0A1510]/85 backdrop-blur-md border border-[#00C878]/40 text-[#F3F7F2] hover:border-[#B6FF5C] hover:text-[#B6FF5C] hover:scale-110 transition-all cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Fanned V-Card Stack */}
      <div className="relative w-full h-full flex items-center justify-center">
        {mods.map((mod, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          const isVisible = abs <= 2;

          // Symmetric V-fan geometry matching the reference
          const x =
            offset === 0
              ? 0
              : offset * (abs === 1 ? 165 : 138);
          const y = abs === 0 ? 0 : abs === 1 ? 18 : 38;
          const rotateZ = offset * 10.5;
          const rotateY = offset * -10;
          const scale = abs === 0 ? 1.04 : abs === 1 ? 0.9 : 0.78;
          const opacity = !isVisible ? 0 : abs === 0 ? 1 : abs === 1 ? 0.88 : 0.45;
          const zIndex = 30 - abs * 10;

          return (
            <motion.div
              key={mod.id}
              initial={false}
              animate={{
                x,
                y,
                rotateZ,
                rotateY,
                scale,
                opacity,
              }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 26,
              }}
              style={{
                zIndex,
                position: 'absolute',
                transformStyle: 'preserve-3d',
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
              onClick={(e) => {
                if (offset !== 0) {
                  e.stopPropagation();
                  setActiveIndex(idx);
                }
              }}
              className={offset !== 0 ? 'cursor-pointer' : ''}
            >
              <div className={offset !== 0 ? 'pointer-events-none' : ''}>
                <ModCardContent mod={mod} onSelect={onSelectMod} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Indicator Dots + Hint */}
      <div className="absolute bottom-3 inset-x-0 z-40 flex flex-col items-center gap-2">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A1510]/80 border border-[#00C878]/25">
          {mods.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              aria-label={`Select ${m.name}`}
              onClick={() => setActiveIndex(idx)}
              className={`rounded-full transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'w-5 h-2 bg-[#B6FF5C]'
                  : 'w-2 h-2 bg-[#9AA89E]/40 hover:bg-[#00C878]'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
