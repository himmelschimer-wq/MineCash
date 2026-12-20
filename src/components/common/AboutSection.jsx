import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Compass, Shield, Sparkles, Swords } from 'lucide-react';
import { useMouseParallax } from '../../hooks/useMouseParallax';
import SlideInText from './SlideInText';

const HIGHLIGHTS = [
  {
    icon: Swords,
    title: 'Tactical Progression',
    desc: 'Every encounter rewards timing, positioning, and gear synergy over button mashing.',
  },
  {
    icon: Compass,
    title: 'Hand-Tuned Worldgen',
    desc: '45+ biomes and 80+ dungeons woven together with cohesive loot and boss progression.',
  },
  {
    icon: Shield,
    title: 'True Challenge Stakes',
    desc: 'Dynamic seasons, Blood Moon sieges, and Soul Anchors give every survival day weight.',
  },
];

const LANDSCAPE_SLIDES = [
  {
    image: '/assets/images/about-landscape.svg',
    eyebrow: 'OVERWORLD • VERDANT ABYSS',
    title: 'Unified 142-Mod Progression Architecture',
    badge: '60+ FPS TUNED',
  },
  {
    image: '/assets/images/about-cinder.svg',
    eyebrow: 'NETHER • CINDER CORE',
    title: '8 Multi-Phase Boss Encounters & Arenas',
    badge: 'THERMAL HAZARDS',
  },
  {
    image: '/assets/images/about-astral.svg',
    eyebrow: 'DIMENSION • ASTRAL SPIRE',
    title: 'Low-Gravity Rift Monoliths & Starlight Realms',
    badge: '3 NEW REALMS',
  },
  {
    image: '/assets/images/about-citadel.svg',
    eyebrow: 'DUNGEONS • EMERALD CITADEL',
    title: '80+ Curated Puzzle Vaults & Trapped Bastions',
    badge: 'TIERED LOOT',
  },
];

export default function AboutSection() {
  const parallax = useMouseParallax(12);
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % LANDSCAPE_SLIDES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused]);

  const currentSlide = LANDSCAPE_SLIDES[slideIndex];

  const prevSlide = (e) => {
    e.stopPropagation();
    setSlideIndex((prev) => (prev - 1 + LANDSCAPE_SLIDES.length) % LANDSCAPE_SLIDES.length);
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setSlideIndex((prev) => (prev + 1) % LANDSCAPE_SLIDES.length);
  };

  return (
    <section
      id="about"
      className="relative py-10 md:py-14 px-4 sm:px-6 md:px-12 lg:px-16 bg-gradient-to-b from-[#050B08] via-[#0A1510] to-[#050B08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Editorial Copy with Staggered Scroll Slide-In */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left w-full">
          <SlideInText direction="left" delay={0.05}>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#102B1B]/70 border border-[#00C878]/35 font-mono-tech text-[11px] uppercase tracking-[0.25em] text-[#B6FF5C] mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              ABOUT THE MODPACK
            </span>
          </SlideInText>

          <SlideInText
            direction="left"
            delay={0.12}
            distance={52}
            as="h2"
            className="font-display text-4xl sm:text-6xl md:text-7xl tracking-wide leading-[0.9] text-[#F3F7F2]"
          >
            BUILT FOR THOSE WHO{' '}
            <span className="emerald-gradient-text">REFUSE TO PLAY SAFE.</span>
          </SlideInText>

          <SlideInText
            direction="left"
            delay={0.2}
            as="p"
            className="mt-6 text-base sm:text-lg text-[#9AA89E] leading-relaxed"
          >
            Minecraft Challenge Modpack was crafted to restore the thrill of your very first
            night—then multiply it across 100+ hours of curated combat, exploration, and
            dimensional mastery.
          </SlideInText>
          <SlideInText
            direction="left"
            delay={0.26}
            as="p"
            className="mt-4 text-sm sm:text-base text-[#9AA89E] leading-relaxed"
          >
            Instead of throwing 300 uncalibrated mods together, every recipe, boss arena, and
            challenge milestone is balanced into one unified progression loop.
          </SlideInText>

          <div className="mt-5 space-y-3">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <SlideInText
                  key={item.title}
                  direction="left"
                  delay={0.3 + idx * 0.08}
                  distance={32}
                >
                  <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-[#101C16]/75 border border-[#00C878]/20 hover:border-[#B6FF5C]/45 transition-colors text-left">
                    <div className="w-10 h-10 rounded-xl bg-[#102B1B] border border-[#00C878]/35 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#B6FF5C]" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-base text-[#F3F7F2]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#9AA89E] mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                </SlideInText>
              );
            })}
          </div>
        </div>

        {/* Switchable 4-Scene Minecraft Landscape Loop with Subtle Parallax */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative"
        >
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onClick={nextSlide}
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
            }}
            className="transition-transform duration-150 ease-out cursor-pointer"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#00C878]/35 shadow-[0_30px_90px_rgba(0,0,0,0.75),0_0_45px_rgba(0,200,120,0.18)] aspect-[16/10] bg-[#050B08]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide.image}
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-[#050B08]/90 via-transparent to-transparent pointer-events-none" />

              {/* Top-right Dots */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#050B08]/75 backdrop-blur-md border border-[#00C878]/30">
                {LANDSCAPE_SLIDES.map((s, idx) => (
                  <button
                    key={s.image}
                    type="button"
                    aria-label={`View ${s.eyebrow}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSlideIndex(idx);
                    }}
                    className={`rounded-full transition-all cursor-pointer ${
                      idx === slideIndex
                        ? 'w-5 h-2 bg-[#B6FF5C]'
                        : 'w-2 h-2 bg-[#9AA89E]/45 hover:bg-[#00C878]'
                    }`}
                  />
                ))}
              </div>

              {/* Left & Right Side Arrows */}
              <button
                type="button"
                aria-label="Previous Scene"
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-[#050B08]/75 backdrop-blur-md border border-[#00C878]/35 text-[#F3F7F2] hover:border-[#B6FF5C] hover:text-[#B6FF5C] hover:scale-105 transition-all cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next Scene"
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-[#050B08]/75 backdrop-blur-md border border-[#00C878]/35 text-[#F3F7F2] hover:border-[#B6FF5C] hover:text-[#B6FF5C] hover:scale-105 transition-all cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Bottom Caption */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.eyebrow}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#B6FF5C]">
                      {currentSlide.eyebrow}
                    </span>
                    <p className="font-heading font-semibold text-sm sm:text-base text-[#F3F7F2]">
                      {currentSlide.title}
                    </p>
                  </motion.div>
                </AnimatePresence>
                <span className="px-3 py-1 rounded-lg bg-[#050B08]/80 border border-[#00C878]/40 font-mono-tech text-xs text-[#00C878] shrink-0">
                  {currentSlide.badge}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
