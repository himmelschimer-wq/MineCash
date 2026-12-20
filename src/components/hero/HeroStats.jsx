import React, { useEffect, useRef, useState } from 'react';
import { MODPACK_META } from '../../data/mods';
import TiltGlossCard from '../common/TiltGlossCard';

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof target !== 'number') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1100;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(eased * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  if (typeof target !== 'number') {
    return (
      <span ref={ref} className="tabular-nums">
        {target}
      </span>
    );
  }

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function HeroStats() {
  const stats = [
    {
      label: 'Curated Mods',
      tag: 'ARSENAL',
      value: MODPACK_META.totalMods,
      suffix: '+',
      blockTex: '/assets/textures/blocks/emerald_block.png',
      itemTex: '/assets/textures/items/enchanted_book.png',
      accent: '#B6FF5C',
      xpPercent: 92,
    },
    {
      label: 'Total Challenges',
      tag: 'TRIALS',
      value: MODPACK_META.totalChallenges,
      suffix: '',
      blockTex: '/assets/textures/blocks/deepslate_emerald_ore.png',
      itemTex: '/assets/textures/items/mace.png',
      accent: '#00C878',
      xpPercent: 78,
    },
    {
      label: 'Available Rewards',
      tag: 'RELICS',
      value: MODPACK_META.availableRewards,
      suffix: '',
      blockTex: '/assets/textures/blocks/gilded_blackstone.png',
      itemTex: '/assets/textures/items/nether_star.png',
      accent: '#FDE047',
      xpPercent: 85,
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4">
      {stats.map((stat) => (
        <TiltGlossCard
          key={stat.label}
          maxTilt={9}
          className="group glass-panel rounded-2xl p-3 sm:p-5 overflow-hidden border border-[#00C878]/30 hover:border-[#B6FF5C]/70"
        >
          {/* Real 128x128 Classique Block Texture Layer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300"
            style={{
              backgroundImage: `url(${stat.blockTex})`,
              backgroundSize: '64px 64px',
              imageRendering: 'pixelated',
              maskImage: 'linear-gradient(135deg, transparent 15%, black 100%)',
              WebkitMaskImage: 'linear-gradient(135deg, transparent 15%, black 100%)',
            }}
          />

          {/* Pixel-beveled corner brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t-2 border-l-2"
            style={{ borderColor: stat.accent }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b-2 border-r-2"
            style={{ borderColor: stat.accent }}
          />

          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="w-1.5 h-1.5 rounded-xs"
                  style={{
                    backgroundColor: stat.accent,
                    boxShadow: `0 0 8px ${stat.accent}`,
                  }}
                />
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9AA89E]">
                  {stat.label}
                </span>
              </div>

              {/* Font filled with matching 128x Classique texture */}
              <div
                className="font-display text-3xl sm:text-5xl leading-none tracking-wide"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.28), rgba(0,0,0,0.12)), url(${stat.blockTex})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  WebkitTextStroke: `1px ${stat.accent}66`,
                  filter: `drop-shadow(0 0 14px ${stat.accent}44)`,
                }}
              >
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
            </div>

            {/* 3D Floating 128x128 Classique Item Relic */}
            <div
              className="relative w-12 h-12 shrink-0 flex items-center justify-center rounded-xl bg-[#050B08]/75 border border-[#00C878]/30 shadow-[0_10px_24px_rgba(0,0,0,0.6)] group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300"
              style={{ transform: 'translateZ(22px)' }}
            >
              <img
                src={stat.itemTex}
                alt={stat.label}
                className="w-9 h-9 object-contain"
                style={{
                  imageRendering: 'pixelated',
                  filter: `drop-shadow(0 0 10px ${stat.accent}88)`,
                }}
              />
            </div>
          </div>

          {/* Minecraft XP-bar accent along bottom */}
          <div className="relative z-10 mt-3.5 flex items-center gap-2">
            <div className="flex-1 h-1 rounded-full bg-[#050B08]/90 overflow-hidden border border-white/10">
              <div
                className="h-full rounded-full transition-all duration-500 group-hover:brightness-125"
                style={{
                  width: `${stat.xpPercent}%`,
                  background: `linear-gradient(90deg, #00C878, ${stat.accent})`,
                  boxShadow: `0 0 10px ${stat.accent}`,
                }}
              />
            </div>
            <span
              className="font-mono-tech text-[9px] tracking-widest uppercase"
              style={{ color: stat.accent }}
            >
              {stat.tag}
            </span>
          </div>
        </TiltGlossCard>
      ))}
    </div>
  );
}
