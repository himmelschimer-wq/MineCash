import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Gem, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import TiltGlossCard from '../common/TiltGlossCard';

const ACCENT_MAP = {
  emerald: {
    border: 'border-[#00C878]/40 hover:border-[#B6FF5C]',
    badge: 'bg-[#00C878]/15 text-[#B6FF5C] border-[#00C878]/45',
    glow: 'from-[#00C878]/20 to-transparent',
    iconColor: 'text-[#00C878]',
  },
  gold: {
    border: 'border-amber-400/40 hover:border-amber-300',
    badge: 'bg-amber-400/15 text-amber-300 border-amber-400/45',
    glow: 'from-amber-400/20 to-transparent',
    iconColor: 'text-amber-300',
  },
  silver: {
    border: 'border-slate-300/35 hover:border-slate-100',
    badge: 'bg-slate-300/15 text-slate-200 border-slate-300/40',
    glow: 'from-slate-300/15 to-transparent',
    iconColor: 'text-slate-200',
  },
};

export default function RewardCard({ reward, onSelect, index = 0 }) {
  const theme = ACCENT_MAP[reward.accent] || ACCENT_MAP.emerald;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="h-full"
    >
      <TiltGlossCard
        onClick={() => onSelect(reward)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(reward);
          }
        }}
        className={`group glass-panel rounded-2xl p-6 h-full cursor-pointer overflow-hidden border ${theme.border}`}
      >
      {/* Subtle top-right radial glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-gradient-to-br ${theme.glow} blur-2xl`}
      />

      <div className="relative z-10 flex items-start justify-between gap-3 mb-5">
        <div className="w-12 h-12 rounded-2xl bg-[#050B08]/80 border border-[#00C878]/25 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
          {reward.rarity === 'Mythic' ? (
            <Crown className={`w-6 h-6 ${theme.iconColor}`} />
          ) : reward.rarity === 'Legendary' ? (
            <Sparkles className={`w-6 h-6 ${theme.iconColor}`} />
          ) : (
            <Gem className={`w-6 h-6 ${theme.iconColor}`} />
          )}
        </div>

        <span
          className={`px-3 py-1 rounded-full font-mono-tech text-[11px] uppercase tracking-wider border ${theme.badge}`}
        >
          {reward.rarity}
        </span>
      </div>

      <h3 className="font-heading font-bold text-xl text-[#F3F7F2] group-hover:text-[#B6FF5C] transition-colors">
        {reward.name}
      </h3>
      <p className="mt-2 text-sm text-[#9AA89E] leading-relaxed line-clamp-2">
        {reward.description}
      </p>

      <div className="mt-5 pt-4 border-t border-[#00C878]/15 flex items-center justify-between gap-3">
        <span className="font-mono-tech text-[11px] text-[#9AA89E] truncate">
          {reward.unlockCondition}
        </span>

        {reward.unlocked ? (
          <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[#B6FF5C] shrink-0">
            <ShieldCheck className="w-4 h-4" />
            Unlocked
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[#9AA89E] shrink-0">
            <Lock className="w-3.5 h-3.5" />
            {reward.progress}%
          </span>
        )}
      </div>
      </TiltGlossCard>
    </motion.div>
  );
}
