import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Github, MessageSquare, CheckCircle2 } from 'lucide-react';
import { MODPACK_META } from '../data/mods';
import ParticleBackground from './common/ParticleBackground';
import SlideInText from './common/SlideInText';

export default function Footer() {
  const navigate = useNavigate();
  const [notice, setNotice] = useState('');

  const goTo = (path) => {
    navigate(path);
  };

  const showNotice = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3000);
  };

  return (
    <footer className="relative bg-[#050B08] pt-12 pb-8 px-4 sm:px-6 md:px-16 lg:px-20 overflow-hidden">
      {/* Top seamless blend overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#050B08] to-transparent z-[1]"
      />
      <ParticleBackground count={16} />

      {/* Large Background Typography */}
      <SlideInText
        direction="up"
        distance={30}
        aria-hidden="true"
        className="pointer-events-none select-none text-center overflow-hidden mb-3"
      >
        <span className="hero-backdrop-text text-[11vw] sm:text-[9vw] leading-none block">
          CONQUER
        </span>
      </SlideInText>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#00C878]/15">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#102B1B] border border-[#00C878]/40 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 64 64" fill="none">
                  <path
                    d="M32 8L54 20V44L32 56L10 44V20L32 8Z"
                    fill="#102B1B"
                    stroke="#00C878"
                    strokeWidth="3"
                  />
                  <path d="M32 8L54 20L32 32L10 20L32 8Z" fill="#00C878" />
                </svg>
              </div>
              <div>
                <p className="font-display text-2xl tracking-wider text-[#F3F7F2] leading-none">
                  {MODPACK_META.name}
                </p>
                <p className="font-mono-tech text-[10px] tracking-[0.25em] text-[#00C878]">
                  {MODPACK_META.version} • CHALLENGE EDITION
                </p>
              </div>
            </div>
            <p className="text-sm text-[#9AA89E] max-w-sm leading-relaxed">
              An atmospheric Minecraft survival &amp; progression modpack built around tactical
              combat, uncharted dimensions, and milestone challenges.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#B6FF5C] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-[#9AA89E]">
              {[
                { path: '/', label: 'Home' },
                { path: '/modpack', label: '3D Modpack' },
                { path: '/about', label: 'About' },
                { path: '/install', label: 'Installation' },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    type="button"
                    onClick={() => goTo(link.path)}
                    className="hover:text-[#B6FF5C] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Download & Community */}
          <div className="md:col-span-4">
            <h4 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#B6FF5C] mb-4">
              Download &amp; Community
            </h4>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => goTo('/install')}
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#101C16] border border-[#00C878]/30 hover:border-[#B6FF5C] text-sm font-heading font-semibold text-[#F3F7F2] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Download className="w-4 h-4 text-[#B6FF5C]" />
                  Download Modpack ({MODPACK_META.version})
                </span>
                <span className="font-mono-tech text-xs text-[#00C878]">
                  {MODPACK_META.packSize}
                </span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    showNotice('GitHub repository link can be configured in MODPACK_META.')
                  }
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#101C16]/80 border border-[#00C878]/20 hover:border-[#00C878]/60 text-sm text-[#9AA89E] hover:text-[#F3F7F2] transition-colors cursor-pointer"
                >
                  <Github className="w-4 h-4 text-[#00C878]" />
                  GitHub
                </button>
                <button
                  type="button"
                  onClick={() =>
                    showNotice('Discord invite link can be configured in MODPACK_META.')
                  }
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#101C16]/80 border border-[#00C878]/20 hover:border-[#00C878]/60 text-sm text-[#9AA89E] hover:text-[#F3F7F2] transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#B6FF5C]" />
                  Discord
                </button>
              </div>

              {notice && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#102B1B]/80 border border-[#00C878]/40 text-xs text-[#B6FF5C]">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{notice}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9AA89E]">
          <p>
            Crafted with React Three Fiber, Drei, GSAP &amp; Framer Motion. Not an official
            Mojang product.
          </p>
          <p className="font-mono-tech">
            © {new Date().getFullYear()} MINECRAFT CHALLENGE MODPACK. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
