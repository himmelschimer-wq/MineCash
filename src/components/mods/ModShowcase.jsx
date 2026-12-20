import React from 'react';
import { Sparkles } from 'lucide-react';
import { MODS } from '../../data/mods';
import SectionHeading from '../common/SectionHeading';
import ModScene from './ModScene';
import ModSpotlightCard from './ModSpotlightCard';

export default function ModShowcase({ onSelectMod }) {
  return (
    <section
      id="modpack"
      className="relative py-14 md:py-16 px-4 sm:px-6 md:px-16 lg:px-20 bg-[#050B08] overflow-hidden"
    >
      {/* Background atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-[#102B1B]/45 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="3D MODPACK SHOWCASE"
          title="CURATED"
          highlight="MOD ARSENAL"
          description="Explore the flagship systems powering the Challenge Modpack. Move your cursor to shift camera depth and click any floating 3D module to inspect its mechanics."
        />

        {/* Featured Offset-Artwork Spotlight Slider Card */}
        <ModSpotlightCard mods={MODS} onSelectMod={onSelectMod} />

        {/* Fanned V-Shape Interactive 3D Card Deck */}
        <div className="relative">
          <ModScene mods={MODS} onSelectMod={onSelectMod} />
          <div className="mt-2 flex items-center justify-center gap-2 font-mono-tech text-[11px] text-[#9AA89E] text-center">
            <Sparkles className="w-3.5 h-3.5 text-[#B6FF5C] shrink-0" />
            <span>SCROLL, USE ← → KEYS, OR CLICK ARROWS TO CYCLE • CLICK CENTER CARD FOR DETAILS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
