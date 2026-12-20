import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Cpu,
  Download,
  Flame,
  Layers,
  PackageCheck,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import Button from '../Button';
import { MODPACK_META } from '../../data/mods';
import { DIFFICULTY_STYLES } from '../../data/challenges';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'install', label: 'Install & Specs' },
];

export default function ModDetails({ mod, onClose, onScrollToInstall }) {
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [mod?.id]);

  useEffect(() => {
    if (!mod) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [mod, onClose]);

  return (
    <AnimatePresence>
      {mod && (
        <motion.div
          key="mod-details-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-5 bg-[#050B08]/85 backdrop-blur-xl"
        >
          <motion.div
            key={mod.id}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 14 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[84vh] flex flex-col overflow-hidden rounded-3xl bg-[#0A1510] border border-[#00C878]/40 shadow-[0_28px_80px_rgba(0,0,0,0.9),0_0_40px_rgba(0,200,120,0.2)]"
          >
            {/* Compact Top Bar */}
            <div className="shrink-0 flex items-center justify-between px-4 sm:px-5 py-3 bg-[#050B08]/90 border-b border-[#00C878]/20">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading font-medium text-[#9AA89E] hover:text-[#B6FF5C] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <div className="flex items-center gap-2.5">
                <span className="font-mono-tech text-[11px] text-[#00C878]">
                  {mod.loader}
                </span>
                <button
                  type="button"
                  aria-label="Close Mod Details"
                  onClick={onClose}
                  className="p-1.5 rounded-xl bg-[#101C16] border border-[#00C878]/30 text-[#F3F7F2] hover:border-[#B6FF5C] hover:text-[#B6FF5C] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Compact Hero Artwork Banner */}
            <div className="relative h-36 sm:h-44 shrink-0 w-full overflow-hidden bg-[#050B08]">
              <img src={mod.image} alt={mod.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1510] via-[#0A1510]/45 to-transparent" />
              <div className="absolute bottom-3.5 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#102B1B]/90 border border-[#00C878]/45 font-mono-tech text-[10px] text-[#B6FF5C] uppercase mb-1.5">
                    <Layers className="w-3 h-3" />
                    {mod.category}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl tracking-wide text-[#F3F7F2] leading-none">
                    {mod.name}
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#050B08]/85 border border-[#00C878]/40 font-mono-tech font-bold text-xs text-[#B6FF5C] shrink-0">
                  {mod.price}
                </span>
              </div>
            </div>

            {/* Compact Tab Bar */}
            <div className="shrink-0 px-4 sm:px-6 pt-3 pb-2 border-b border-[#00C878]/15 flex items-center gap-2 bg-[#08110C]">
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-1.5 rounded-xl font-mono-tech text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                      active
                        ? 'bg-[#00C878] text-[#050B08] font-bold shadow-[0_0_16px_rgba(0,200,120,0.35)]'
                        : 'text-[#9AA89E] hover:text-[#F3F7F2] hover:bg-[#102B1B]/50'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Scrollable Compact Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {activeTab === 'overview' && (
                <>
                  <p className="text-sm text-[#F3F7F2]/90 leading-relaxed">
                    {mod.fullDescription}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-[#101C16]/85 border border-[#00C878]/20 p-4">
                      <h3 className="flex items-center gap-1.5 font-heading font-bold text-sm text-[#B6FF5C] mb-2.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        Key Features
                      </h3>
                      <ul className="space-y-1.5">
                        {mod.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-[#9AA89E]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#00C878] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-[#101C16]/85 border border-[#00C878]/20 p-4">
                      <h3 className="flex items-center gap-1.5 font-heading font-bold text-sm text-[#00C878] mb-2.5">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        Gameplay Changes
                      </h3>
                      <ul className="space-y-1.5">
                        {mod.gameplayChanges.map((change, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-[#9AA89E]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B6FF5C] shrink-0 mt-1.5" />
                            <span>{change}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'challenges' && (
                <div className="space-y-3">
                  {(mod.challenges || []).map((ch, i) => {
                    const diff = DIFFICULTY_STYLES[ch.difficulty] || DIFFICULTY_STYLES.Medium;
                    return (
                      <div
                        key={i}
                        className="rounded-2xl bg-[#101C16]/85 border border-[#00C878]/25 p-4 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 font-heading font-bold text-sm text-[#F3F7F2]">
                            <Flame className="w-4 h-4 text-[#B6FF5C]" />
                            {ch.name}
                          </span>
                          <span
                            className="px-2.5 py-0.5 rounded-full font-mono-tech text-[10px] font-semibold uppercase"
                            style={{
                              backgroundColor: diff.bg,
                              border: `1px solid ${diff.border}`,
                              color: diff.color,
                            }}
                          >
                            {diff.label}
                          </span>
                        </div>

                        <p className="text-xs text-[#9AA89E] leading-relaxed">{ch.description}</p>

                        {ch.objectives && (
                          <ul className="space-y-1">
                            {ch.objectives.map((obj, idx) => (
                              <li
                                key={idx}
                                className="flex items-center gap-2 text-xs text-[#F3F7F2]/85"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#00C878] shrink-0" />
                                <span>{obj}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="pt-2 border-t border-[#00C878]/15 flex items-center gap-1.5 text-xs font-mono-tech text-[#B6FF5C]">
                          <Award className="w-3.5 h-3.5 shrink-0" />
                          <span>Reward: {ch.reward}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'install' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="rounded-xl bg-[#101C16] border border-[#00C878]/20 p-3.5">
                      <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#9AA89E] uppercase mb-1">
                        <Cpu className="w-3.5 h-3.5 text-[#00C878]" />
                        Loader
                      </div>
                      <p className="font-heading font-semibold text-sm text-[#F3F7F2]">
                        {mod.loader}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#101C16] border border-[#00C878]/20 p-3.5 sm:col-span-2">
                      <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#9AA89E] uppercase mb-1.5">
                        <PackageCheck className="w-3.5 h-3.5 text-[#B6FF5C]" />
                        Dependencies
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {mod.dependencies.map((dep) => (
                          <span
                            key={dep}
                            className="px-2.5 py-0.5 rounded-md bg-[#050B08] border border-[#00C878]/25 font-mono-tech text-[11px] text-[#F3F7F2]"
                          >
                            {dep}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#101C16]/80 border border-[#00C878]/20 p-4">
                    <h3 className="font-heading font-bold text-sm text-[#F3F7F2] mb-2.5">
                      Installation Steps
                    </h3>
                    <ol className="space-y-1.5">
                      {mod.installationInstructions.map((step, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-[#9AA89E]">
                          <span className="font-mono-tech text-[10px] px-1.5 py-0.5 rounded bg-[#102B1B] text-[#B6FF5C] border border-[#00C878]/30">
                            0{i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </div>

            {/* Compact Footer Bar */}
            <div className="shrink-0 px-4 sm:px-6 py-3 bg-[#050B08]/90 border-t border-[#00C878]/20 flex items-center justify-between gap-3">
              <span className="text-[11px] text-[#9AA89E] truncate">
                {MODPACK_META.name} {MODPACK_META.version} • {MODPACK_META.packSize}
              </span>

              <div className="flex items-center gap-2 shrink-0">
                <Button size="sm" variant="ghost" onClick={onClose}>
                  Close
                </Button>
                <Button
                  size="sm"
                  variant="primary"
                  icon={Download}
                  onClick={() => {
                    onClose();
                    if (onScrollToInstall) onScrollToInstall();
                  }}
                >
                  Get Pack
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
