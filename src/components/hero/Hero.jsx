import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import Button from '../Button';
import HeroScene from './HeroScene';
import HeroStats from './HeroStats';
import ParticleBackground from '../common/ParticleBackground';
import { useMouseParallax } from '../../hooks/useMouseParallax';
import { loadMinecraftItemTextures } from '../../utils/spriteTextures';

const LETTERS = 'CHALLENGE'.split('');

function FlowingItemBackground({ activeIndex, parallax }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    let mounted = true;
    loadMinecraftItemTextures().then((loaded) => {
      if (mounted) setItems(loaded);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const lanes = useMemo(
    () => [
      { top: '12%', size: 58, duration: 20, delay: -3, dir: 1, opacity: 0.45, depth: 18 },
      { top: '24%', size: 48, duration: 17, delay: -10, dir: -1, opacity: 0.38, depth: 26 },
      { top: '36%', size: 68, duration: 24, delay: -6, dir: 1, opacity: 0.42, depth: 14 },
      { top: '50%', size: 52, duration: 19, delay: -13, dir: -1, opacity: 0.36, depth: 24 },
      { top: '63%', size: 64, duration: 22, delay: -8, dir: 1, opacity: 0.44, depth: 20 },
      { top: '76%', size: 46, duration: 16, delay: -11, dir: -1, opacity: 0.36, depth: 30 },
      { top: '18%', size: 54, duration: 21, delay: -15, dir: 1, opacity: 0.4, depth: 16 },
      { top: '70%', size: 60, duration: 23, delay: -2, dir: -1, opacity: 0.42, depth: 22 },
    ],
    []
  );

  if (items.length === 0) return null;

  // Pick other items (excluding the active center 3D item) and cycle smoothly without resetting flow position
  const otherItems = items.filter((_, idx) => idx !== activeIndex % items.length);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-[1]"
    >
      {lanes.map((lane, i) => {
        const sprite = otherItems[(i + activeIndex) % otherItems.length];
        if (!sprite) return null;

        return (
          <div
            key={i}
            className="absolute left-0 transition-transform duration-200 ease-out"
            style={{
              top: lane.top,
              opacity: lane.opacity,
              transform: `translate3d(${parallax.x * lane.depth}px, ${-parallax.y * lane.depth}px, 0)`,
            }}
          >
            <img
              src={sprite.pngUrl}
              alt=""
              className={lane.dir === 1 ? 'animate-flow-ltr' : 'animate-flow-rtl'}
              style={{
                width: `${lane.size}px`,
                height: `${lane.size}px`,
                imageRendering: 'pixelated',
                animationDuration: `${lane.duration}s`,
                animationDelay: `${lane.delay}s`,
                filter: 'drop-shadow(0 0 18px rgba(0, 200, 120, 0.45))',
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

function InteractiveBackdropText({ parallax, ready }) {
  const containerRef = useRef(null);
  const letterRefs = useRef([]);
  const [pointer, setPointer] = useState({ x: -9999, y: -9999, active: false });
  const [burstIdx, setBurstIdx] = useState(null);

  useEffect(() => {
    const handleMove = (e) => {
      setPointer({ x: e.clientX, y: e.clientY, active: true });
    };
    const handleLeave = () => {
      setPointer((prev) => ({ ...prev, active: false }));
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center overflow-hidden z-0 select-none"
      style={{
        transform: `translate3d(${parallax.x * -10}px, ${parallax.y * 8}px, 0)`,
        transition: 'transform 180ms ease-out',
      }}
    >
      <div className="flex items-center justify-center tracking-[0.04em] pl-[0.04em] leading-none font-display">
        {LETTERS.map((char, idx) => {
          let proximity = 0;
          const el = letterRefs.current[idx];
          if (el && pointer.active) {
            const rect = el.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dist = Math.hypot(pointer.x - cx, pointer.y - cy);
            const radius = Math.max(150, rect.width * 1.45);
            proximity = Math.max(0, 1 - dist / radius);
          }

          const isBurst = burstIdx === idx;
          const intensity = isBurst ? 1 : proximity;
          const scale = 1 + intensity * 0.09;
          const liftY = -intensity * 10;

          return (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0.6, y: 34 }}
              animate={
                ready
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.6, y: 34 }
              }
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 22,
                delay: 0.08 + idx * 0.035,
              }}
              className="inline-block"
            >
              <span
                ref={(node) => {
                  letterRefs.current[idx] = node;
                }}
                onClick={() => {
                  setBurstIdx(idx);
                  setTimeout(() => setBurstIdx(null), 450);
                }}
                className="inline-block cursor-pointer transition-all duration-150 ease-out text-[21vw] sm:text-[18.5vw] lg:text-[16.5vw]"
                style={{
                  transform: `translateY(${liftY}px) scale(${scale})`,
                  color:
                    intensity > 0.08
                      ? `rgba(${Math.round(182 * intensity + 243 * (1 - intensity))}, ${Math.round(
                          255 * intensity + 247 * (1 - intensity)
                        )}, ${Math.round(92 * intensity + 242 * (1 - intensity))}, ${
                          0.16 + intensity * 0.55
                        })`
                      : 'rgba(243, 247, 242, 0.16)',
                  WebkitTextStroke:
                    intensity > 0.12
                      ? `1.5px rgba(0, 200, 120, ${0.35 + intensity * 0.65})`
                      : '1px rgba(0, 200, 120, 0.14)',
                  textShadow:
                    intensity > 0.1
                      ? `0 0 ${24 + intensity * 40}px rgba(0, 200, 120, ${0.25 + intensity * 0.6})`
                      : '0 0 24px rgba(0, 200, 120, 0.08)',
                }}
              >
                {char}
              </span>
            </motion.span>
          );
        })}
      </div>
    </div>
  );
}

export default function Hero({ ready = true }) {
  const navigate = useNavigate();
  const parallax = useMouseParallax(1);
  const [activeItemIndex, setActiveItemIndex] = useState(0);

  const handleCycleItem = useCallback((total) => {
    setActiveItemIndex((prev) => (prev + 1) % total);
  }, []);

  const goTo = (path) => {
    navigate(path);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-between pt-16 pb-6 px-4 sm:px-6 md:px-16 lg:px-20 overflow-hidden bg-[radial-gradient(ellipse_at_center,_rgba(16,43,27,0.75)_0%,_rgba(10,21,16,0.92)_50%,_#050B08_100%)]"
    >
      {/* Subtle atmospheric particles */}
      <ParticleBackground count={22} />

      {/* Other Minecraft PNG textures flowing across the background */}
      <FlowingItemBackground activeIndex={activeItemIndex} parallax={parallax} />

      {/* Emerald radial spotlight behind central 3D block (tracks cursor) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 w-[520px] h-[520px] md:w-[740px] md:h-[740px] rounded-full bg-[#00C878]/14 blur-[120px] transition-transform duration-200 ease-out"
        style={{
          transform: `translate(calc(-50% + ${parallax.x * 75}px), calc(-50% + ${-parallax.y * 60}px))`,
        }}
      />

      {/* Centered Reference-1 Hero Composition: Interactive "CHALLENGE" Text Behind 3D PNG Item */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 flex items-center justify-center min-h-[190px] sm:min-h-[290px] lg:min-h-[390px]">
        <InteractiveBackdropText parallax={parallax} ready={ready} />
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative z-10 w-full h-[190px] sm:h-[290px] lg:h-[390px] flex items-center justify-center"
        >
          <HeroScene activeIndex={activeItemIndex} onCycle={handleCycleItem} />
        </motion.div>
      </div>

      {/* Bottom CTAs + Statistics Bar */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.94 }}
        animate={
          ready
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 28, scale: 0.94 }
        }
        transition={{ type: 'spring', stiffness: 240, damping: 22, delay: 0.32 }}
        className="relative z-10 w-full space-y-4"
      >
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
          <Button
            size="md"
            variant="primary"
            iconRight={ArrowRight}
            onClick={() => goTo('/modpack')}
            className="text-xs sm:text-sm px-4 sm:px-7 py-2.5 sm:py-3.5"
          >
            Explore Modpack
          </Button>
          <Button
            size="md"
            variant="secondary"
            icon={Download}
            onClick={() => goTo('/install')}
            className="text-xs sm:text-sm px-4 sm:px-7 py-2.5 sm:py-3.5"
          >
            Install Guide
          </Button>
        </div>

        <HeroStats />
      </motion.div>

      {/* Seamless bottom fade into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#050B08] z-[5]"
      />
    </section>
  );
}
