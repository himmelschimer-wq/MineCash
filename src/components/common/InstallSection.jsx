import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Cpu, Download, Play } from 'lucide-react';
import { MODPACK_META, MODS } from '../../data/mods';
import SectionHeading from './SectionHeading';
import Button from '../Button';

const STEPS = [
  {
    step: '01',
    icon: Download,
    title: 'Download Modpack Manifest',
    description:
      'Grab the official Challenge Modpack bundle manifest and configuration preset.',
  },
  {
    step: '02',
    icon: Cpu,
    title: 'Install Minecraft Forge Loader',
    description:
      'Use Forge 47.3.0 (or NeoForge) in your launcher and allocate 6 GB RAM for smooth 3D worldgen.',
  },
  {
    step: '03',
    icon: Play,
    title: 'Launch & Start Your Challenge',
    description:
      'Create a world with World Type "Challenge Continents" and track your milestones from Day 1.',
  },
];

export default function InstallSection() {
  const [downloaded, setDownloaded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleDownloadManifest = () => {
    const manifest = {
      name: MODPACK_META.name,
      version: MODPACK_META.version,
      minecraft: MODPACK_META.minecraftVersion,
      loader: MODPACK_META.loader,
      recommendedRamGB: 6,
      worldType: 'challenge:continents',
      featuredMods: MODS.map((m) => ({
        id: m.id,
        name: m.name,
        version: m.versionCompatibility,
        dependencies: m.dependencies,
      })),
    };

    const blob = new Blob([JSON.stringify(manifest, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `minecraft-challenge-${MODPACK_META.version}-manifest.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2600);
  };

  const handleCopyProfile = async () => {
    const text = `Minecraft ${MODPACK_META.minecraftVersion} | ${MODPACK_META.loader} | JVM: -Xmx6G -Xms4G`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="install"
      className="relative py-14 md:py-16 px-4 sm:px-6 md:px-16 lg:px-20 bg-gradient-to-b from-[#050B08] via-[#0A1510]/75 to-[#050B08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="QUICK SETUP"
          title="THREE STEPS TO"
          highlight="LAUNCH"
          description={`Ready for ${MODPACK_META.loader}. Follow the steps below to start your Challenge run.`}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#102B1B] border border-[#00C878]/40 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#B6FF5C]" />
                    </div>
                    <span className="font-display text-4xl text-[#00C878]/45">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-[#F3F7F2]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#9AA89E] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#00C878]/15 font-mono-tech text-xs text-[#00C878]">
                  {idx === 0 && `Pack Size: ${MODPACK_META.packSize} • ${MODPACK_META.version}`}
                  {idx === 1 && `Loader: ${MODPACK_META.loader}`}
                  {idx === 2 && 'World Type: Challenge Continents'}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Action Bar */}
        <div className="mt-6 glass-panel rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-heading font-bold text-lg text-[#F3F7F2]">
              {MODPACK_META.name} {MODPACK_META.version}
            </p>
            <p className="text-xs sm:text-sm text-[#9AA89E]">
              Includes {MODPACK_META.totalMods} curated mods, {MODPACK_META.totalChallenges}{' '}
              challenges, and {MODPACK_META.availableRewards} rewards.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="secondary"
              size="md"
              icon={copied ? Check : Copy}
              onClick={handleCopyProfile}
            >
              {copied ? 'Copied Profile' : 'Copy JVM & Loader'}
            </Button>
            <Button
              variant="primary"
              size="md"
              icon={downloaded ? Check : Download}
              onClick={handleDownloadManifest}
            >
              {downloaded ? 'Manifest Downloaded' : 'Download Manifest'}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
