import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2, Flame, Lightbulb, Target, X } from 'lucide-react';
import { DIFFICULTY_STYLES } from '../../data/challenges';
import Button from '../Button';

export default function ChallengeDetails({ challenge, onClose }) {
  useEffect(() => {
    if (!challenge) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [challenge, onClose]);

  const diff = challenge
    ? DIFFICULTY_STYLES[challenge.difficulty] || DIFFICULTY_STYLES.Medium
    : null;

  return (
    <AnimatePresence>
      {challenge && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[#050B08]/85 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl bg-[#0A1510] border border-[#00C878]/40 p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.85)] max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              aria-label="Close Challenge Details"
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-xl bg-[#101C16] border border-[#00C878]/30 text-[#F3F7F2] hover:border-[#B6FF5C] hover:text-[#B6FF5C] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-tech text-xs font-semibold uppercase"
                style={{
                  backgroundColor: diff.bg,
                  border: `1px solid ${diff.border}`,
                  color: diff.color,
                }}
              >
                <Flame className="w-3.5 h-3.5" />
                {diff.label} Difficulty
              </span>
              <span className="px-3 py-1 rounded-full bg-[#102B1B]/70 border border-[#00C878]/30 font-mono-tech text-xs text-[#B6FF5C] uppercase">
                {challenge.status}
              </span>
            </div>

            <h3 className="font-display text-4xl sm:text-5xl tracking-wide text-[#F3F7F2]">
              {challenge.name}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#9AA89E] leading-relaxed">
              {challenge.description}
            </p>

            {/* Progress Bar */}
            <div className="mt-6 p-4 rounded-2xl bg-[#101C16] border border-[#00C878]/20">
              <div className="flex items-center justify-between text-xs font-mono-tech mb-2">
                <span className="text-[#9AA89E]">CURRENT PROGRESSION</span>
                <span className="text-[#B6FF5C]">
                  {challenge.currentValue} ({challenge.progress}%)
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#050B08] overflow-hidden border border-[#00C878]/20">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#00C878] to-[#B6FF5C]"
                  style={{ width: `${challenge.progress}%` }}
                />
              </div>
            </div>

            {/* Objectives */}
            <div className="mt-6">
              <h4 className="flex items-center gap-2 font-heading font-bold text-sm uppercase tracking-wider text-[#F3F7F2] mb-3">
                <Target className="w-4 h-4 text-[#00C878]" />
                Challenge Objectives
              </h4>
              <ul className="space-y-2.5">
                {challenge.objectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#101C16]/70 border border-[#00C878]/15 text-sm text-[#F3F7F2]/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00C878] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Reward & Strategy Tip */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#102B1B]/45 border border-[#00C878]/30">
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#B6FF5C] uppercase mb-1.5">
                  <Award className="w-4 h-4" />
                  Completion Reward
                </div>
                <p className="text-sm font-heading font-semibold text-[#F3F7F2]">
                  {challenge.reward}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#101C16] border border-[#00C878]/20">
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#00C878] uppercase mb-1.5">
                  <Lightbulb className="w-4 h-4" />
                  Survival Tip
                </div>
                <p className="text-xs text-[#9AA89E] leading-relaxed">{challenge.tips}</p>
              </div>
            </div>

            <div className="mt-7 flex justify-end">
              <Button variant="primary" size="md" onClick={onClose}>
                Close Panel
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
