import React, { useMemo, useState } from 'react';
import { CHALLENGES, DIFFICULTY_STYLES } from '../../data/challenges';
import SectionHeading from '../common/SectionHeading';
import ParticleBackground from '../common/ParticleBackground';
import ChallengeCard from './ChallengeCard';
import ChallengeDetails from './ChallengeDetails';

export default function ChallengeSection() {
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [filter, setFilter] = useState('All');

  const difficulties = ['All', 'Easy', 'Medium', 'Hard', 'Extreme'];

  const filtered = useMemo(() => {
    if (filter === 'All') return CHALLENGES;
    return CHALLENGES.filter((c) => c.difficulty === filter);
  }, [filter]);

  return (
    <section
      id="challenges"
      className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#050B08] via-[#0A1510]/80 to-[#050B08] overflow-hidden"
    >
      <div
        className="voxel-grid-bg pointer-events-none absolute inset-0 opacity-45"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
        }}
      />
      <ParticleBackground count={16} />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="PROGRESSION SYSTEM"
          title="FLAGSHIP"
          highlight="CHALLENGES"
          description="Every world is a test of endurance and mastery. Track your milestones, conquer Blood Moon sieges, and claim mythic rewards."
        />

        {/* Difficulty Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {difficulties.map((level) => {
            const active = filter === level;
            const style = DIFFICULTY_STYLES[level];
            return (
              <button
                key={level}
                type="button"
                onClick={() => setFilter(level)}
                className={`px-4 py-1.5 rounded-full font-mono-tech text-xs uppercase tracking-wider transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#00C878] text-[#050B08] border-[#B6FF5C] font-bold shadow-[0_0_20px_rgba(0,200,120,0.35)]'
                    : 'bg-[#101C16]/80 text-[#9AA89E] border-[#00C878]/20 hover:border-[#00C878]/50 hover:text-[#F3F7F2]'
                }`}
                style={
                  !active && style
                    ? { borderColor: style.border, color: style.color }
                    : undefined
                }
              >
                {level}
              </button>
            );
          })}
        </div>

        {/* Challenge Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((challenge, idx) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              index={idx}
              onSelect={setSelectedChallenge}
            />
          ))}
        </div>
      </div>

      <ChallengeDetails
        challenge={selectedChallenge}
        onClose={() => setSelectedChallenge(null)}
      />
    </section>
  );
}
