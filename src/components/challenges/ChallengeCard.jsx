import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ChevronRight, Clock, Flame } from 'lucide-react';
import { DIFFICULTY_STYLES } from '../../data/challenges';
import TiltGlossCard from '../common/TiltGlossCard';

export default function ChallengeCard({ challenge, onSelect, index = 0 }) {
  const diff = DIFFICULTY_STYLES[challenge.difficulty] || DIFFICULTY_STYLES.Medium;
  const isCompleted = challenge.status === 'Completed';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="h-full"
    >
      <TiltGlossCard
        onClick={() => onSelect(challenge)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(challenge);
          }
        }}
        className="group glass-panel rounded-2xl p-6 h-full flex flex-col justify-between cursor-pointer overflow-hidden hover:border-[#B6FF5C]/65"
      >
      {/* Subtle top accent bar matching difficulty */}
      <div
        className="absolute top-0 left-0 right-0 h-1 opacity-80"
        style={{ backgroundColor: diff.color }}
      />

      <div>
        {/* Top Row: Difficulty Badge & Completion Status */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-tech text-[11px] font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: diff.bg,
              border: `1px solid ${diff.border}`,
              color: diff.color,
            }}
          >
            <Flame className="w-3.5 h-3.5" />
            {diff.label}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider ${
              isCompleted ? 'text-[#B6FF5C]' : 'text-[#9AA89E]'
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-[#B6FF5C]" />
            ) : (
              <Clock className="w-3.5 h-3.5 text-[#00C878]" />
            )}
            {challenge.status}
          </span>
        </div>

        {/* Title & Description */}
        <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#00C878] uppercase">
          {challenge.category}
        </span>
        <h3 className="font-heading font-bold text-xl text-[#F3F7F2] group-hover:text-[#B6FF5C] transition-colors mt-1">
          {challenge.name}
        </h3>
        <p className="mt-2 text-sm text-[#9AA89E] leading-relaxed line-clamp-3">
          {challenge.description}
        </p>
      </div>

      {/* Bottom Progress & Reward */}
      <div className="mt-6 pt-4 border-t border-[#00C878]/15 space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs font-mono-tech mb-1.5">
            <span className="text-[#9AA89E]">{challenge.currentValue}</span>
            <span className="text-[#B6FF5C]">{challenge.progress}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#050B08] border border-[#00C878]/20 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${challenge.progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="h-full rounded-full"
              style={{
                background: isCompleted
                  ? 'linear-gradient(90deg, #00C878, #B6FF5C)'
                  : `linear-gradient(90deg, #00C878, ${diff.color})`,
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1.5 text-xs text-[#F3F7F2]/90 truncate">
            <Award className="w-4 h-4 text-[#B6FF5C] shrink-0" />
            <span className="truncate">{challenge.reward}</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9AA89E] group-hover:text-[#B6FF5C] group-hover:translate-x-1 transition-all shrink-0" />
        </div>
      </div>
      </TiltGlossCard>
    </motion.div>
  );
}
