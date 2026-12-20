import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Lock, ShieldCheck, Sparkles, X } from 'lucide-react';
import { REWARDS } from '../../data/rewards';
import SectionHeading from '../common/SectionHeading';
import ParticleBackground from '../common/ParticleBackground';
import RewardCard from './RewardCard';
import Button from '../Button';

export default function RewardSection() {
  const [selectedReward, setSelectedReward] = useState(null);

  useEffect(() => {
    if (!selectedReward) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedReward(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedReward]);

  return (
    <section
      id="rewards"
      className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#050B08] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[600px] h-[400px] rounded-full bg-[#00C878]/10 blur-[140px]"
      />
      <ParticleBackground count={16} />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="ACHIEVEMENTS & TROPHIES"
          title="REWARD"
          highlight="VAULT"
          description="Unlockable relics, rare achievements, and completionist badges forged with emerald, silver, and gold prestige."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REWARDS.map((reward, idx) => (
            <RewardCard
              key={reward.id}
              reward={reward}
              index={idx}
              onSelect={setSelectedReward}
            />
          ))}
        </div>
      </div>

      {/* Reward Details Modal */}
      <AnimatePresence>
        {selectedReward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedReward(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[#050B08]/85 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-[#0A1510] border border-[#00C878]/45 p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                aria-label="Close Reward Details"
                onClick={() => setSelectedReward(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-[#101C16] border border-[#00C878]/30 text-[#F3F7F2] hover:border-[#B6FF5C] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#102B1B] border border-[#00C878]/40 flex items-center justify-center">
                  <Crown className="w-6 h-6 text-[#B6FF5C]" />
                </div>
                <div>
                  <span className="font-mono-tech text-xs uppercase tracking-widest text-[#00C878]">
                    {selectedReward.rarity} REWARD
                  </span>
                  <h3 className="font-display text-3xl text-[#F3F7F2] leading-none mt-1">
                    {selectedReward.name}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#9AA89E] leading-relaxed">
                {selectedReward.description}
              </p>

              <p className="mt-4 p-3.5 rounded-xl bg-[#101C16] border border-[#00C878]/20 italic text-xs text-[#F3F7F2]/80">
                "{selectedReward.lore}"
              </p>

              <div className="mt-5">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#9AA89E]">
                  Unlock Condition
                </span>
                <p className="mt-1 font-heading font-semibold text-sm text-[#B6FF5C]">
                  {selectedReward.unlockCondition}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedReward.stats.map((stat) => (
                  <span
                    key={stat}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#102B1B]/70 border border-[#00C878]/30 font-mono-tech text-xs text-[#F3F7F2]"
                  >
                    <Sparkles className="w-3 h-3 text-[#B6FF5C]" />
                    {stat}
                  </span>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-[#00C878]/20 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono-tech text-xs">
                  {selectedReward.unlocked ? (
                    <span className="inline-flex items-center gap-1.5 text-[#B6FF5C]">
                      <ShieldCheck className="w-4 h-4" />
                      Claimed in Vault
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[#9AA89E]">
                      <Lock className="w-4 h-4" />
                      Locked ({selectedReward.progress}% progress)
                    </span>
                  )}
                </div>

                <Button size="sm" onClick={() => setSelectedReward(null)}>
                  Done
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
