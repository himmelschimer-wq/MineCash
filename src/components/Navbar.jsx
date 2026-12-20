import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';

const NAV_ITEMS = [
  { id: 'home', path: '/', label: 'Home', keyNum: '1', icon: '/assets/textures/items/emerald.png' },
  { id: 'modpack', path: '/modpack', label: 'Modpack', keyNum: '2', icon: '/assets/textures/items/netherite_sword.png' },
  { id: 'about', path: '/about', label: 'About', keyNum: '3', icon: '/assets/textures/items/enchanted_book.png' },
  { id: 'install', path: '/install', label: 'Install', keyNum: '4', icon: '/assets/textures/items/compass_00.png' },
];

export default function Navbar({ ready = true }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeSection =
    location.pathname.startsWith('/mod')
      ? 'modpack'
      : location.pathname.startsWith('/about')
      ? 'about'
      : location.pathname.startsWith('/install')
      ? 'install'
      : 'home';

  const handleNavClick = (path) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.06 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
        {/* Left: Beveled Emerald Brand Mark */}
        <button
          type="button"
          onClick={() => handleNavClick('/')}
          className="flex items-center gap-3 group cursor-pointer focus:outline-none shrink-0"
        >
          <div className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-[#0A1510]/85 backdrop-blur-md border border-[#00C878]/40 group-hover:border-[#B6FF5C] transition-all shadow-[0_0_24px_rgba(0,200,120,0.22)]">
            <img
              src="/assets/textures/items/emerald.png"
              alt="Minecraft Challenge"
              className="w-6 h-6 object-contain group-hover:scale-110 transition-transform"
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
          <div className="text-left leading-none">
            <span className="block font-display text-xl tracking-wider text-[#F3F7F2] group-hover:text-[#B6FF5C] transition-colors">
              MINECRAFT
            </span>
            <span className="block font-mono-tech text-[9px] tracking-[0.26em] text-[#00C878]">
              CHALLENGE
            </span>
          </div>
        </button>

        {/* Center: Minecraft Hotbar HUD Navigation */}
        <nav
          aria-label="Hotbar Navigation"
          className={`hidden md:flex items-center gap-1.5 p-1.5 rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'bg-[#07110C]/90 backdrop-blur-2xl border border-[#00C878]/35 shadow-[0_16px_44px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.12)]'
              : 'bg-[#0A1510]/70 backdrop-blur-xl border border-[#00C878]/25 shadow-[0_12px_36px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)]'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.path)}
                className={`relative flex items-center gap-2.5 px-3.5 py-2 rounded-xl transition-colors cursor-pointer group focus:outline-none ${
                  isActive ? 'text-[#F3F7F2]' : 'text-[#9AA89E] hover:text-[#F3F7F2]'
                }`}
              >
                {/* Active Hotbar Slot Highlight */}
                {isActive && (
                  <motion.span
                    layoutId="hotbar-active-slot"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#102B1B]/95 to-[#0A1911]/95 border border-[#B6FF5C]/70 shadow-[0_0_22px_rgba(0,200,120,0.35),inset_0_1px_0_rgba(182,255,92,0.3)]"
                  />
                )}

                {/* 128x128 Classique Item Icon */}
                <img
                  src={item.icon}
                  alt=""
                  className={`relative z-10 w-4 h-4 object-contain transition-transform duration-200 ${
                    isActive ? 'scale-110' : 'opacity-80 group-hover:opacity-100 group-hover:scale-110'
                  }`}
                  style={{ imageRendering: 'pixelated' }}
                />

                {/* Horizontal Label */}
                <span className="relative z-10 font-heading font-semibold text-xs uppercase tracking-wider">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right: Download CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <Button
              size="sm"
              variant="primary"
              icon={Download}
              onClick={() => handleNavClick('/install')}
              className="rounded-xl"
            >
              Download
            </Button>
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-xl bg-[#101C16]/85 border border-[#00C878]/30 text-[#F3F7F2] hover:border-[#B6FF5C] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden mt-3 overflow-hidden bg-[#050B08]/95 backdrop-blur-2xl border-b border-[#00C878]/25"
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.path)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-heading font-medium transition-all ${
                      isActive
                        ? 'bg-[#00C878]/20 text-[#B6FF5C] border border-[#00C878]/40'
                        : 'text-[#9AA89E] hover:bg-[#102B1B]/40 hover:text-[#F3F7F2]'
                    }`}
                  >
                    <img
                      src={item.icon}
                      alt=""
                      className="w-5 h-5 object-contain"
                      style={{ imageRendering: 'pixelated' }}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <Button
                size="md"
                variant="primary"
                icon={Download}
                className="w-full mt-2"
                onClick={() => handleNavClick('/install')}
              >
                Download Modpack
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
