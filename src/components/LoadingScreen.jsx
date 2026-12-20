import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 1750);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050B08]"
        >
          <div className="relative flex items-center justify-center">
            {/* Ambient emerald glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-64 h-64 rounded-full bg-[#00C878]/20 blur-[75px]"
            />

            {/* Motion Graphics: Drawing & Texturing a Classique Grass Block */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <svg
                width="180"
                height="180"
                viewBox="0 0 160 160"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <clipPath id="face-top">
                    <polygon points="80,18 136,50 80,82 24,50" />
                  </clipPath>
                  <clipPath id="face-left">
                    <polygon points="24,50 80,82 80,144 24,112" />
                  </clipPath>
                  <clipPath id="face-right">
                    <polygon points="136,50 80,82 80,144 136,112" />
                  </clipPath>

                  <clipPath id="wipe-top">
                    <motion.rect
                      x="20"
                      y="16"
                      height="70"
                      initial={{ width: 0 }}
                      animate={{ width: 120 }}
                      transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </clipPath>
                  <clipPath id="wipe-left">
                    <motion.rect
                      x="20"
                      width="64"
                      y="48"
                      initial={{ height: 0 }}
                      animate={{ height: 100 }}
                      transition={{ duration: 0.55, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </clipPath>
                  <clipPath id="wipe-right">
                    <motion.rect
                      x="78"
                      width="64"
                      y="48"
                      initial={{ height: 0 }}
                      animate={{ height: 100 }}
                      transition={{ duration: 0.55, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </clipPath>
                </defs>

                {/* Base Dark Isometric Fill */}
                <polygon points="80,18 136,50 136,112 80,144 24,112 24,50" fill="#0A1510" />

                {/* Left Face */}
                <g clipPath="url(#face-left)">
                  <g clipPath="url(#wipe-left)">
                    <g transform="translate(24,50) skewY(29.7)">
                      <image
                        href="/assets/textures/blocks/grass_block_side.png"
                        x="0"
                        y="0"
                        width="56"
                        height="62"
                        preserveAspectRatio="none"
                        style={{ imageRendering: 'pixelated' }}
                      />
                      <rect x="0" y="0" width="56" height="18" fill="#00C878" fillOpacity="0.32" />
                      <rect x="0" y="0" width="56" height="62" fill="#000000" fillOpacity="0.14" />
                    </g>
                  </g>
                </g>

                {/* Right Face */}
                <g clipPath="url(#face-right)">
                  <g clipPath="url(#wipe-right)">
                    <g transform="translate(80,82) skewY(-29.7)">
                      <image
                        href="/assets/textures/blocks/grass_block_side.png"
                        x="0"
                        y="0"
                        width="56"
                        height="62"
                        preserveAspectRatio="none"
                        style={{ imageRendering: 'pixelated' }}
                      />
                      <rect x="0" y="0" width="56" height="18" fill="#00C878" fillOpacity="0.25" />
                      <rect x="0" y="0" width="56" height="62" fill="#000000" fillOpacity="0.32" />
                    </g>
                  </g>
                </g>

                {/* Top Face */}
                <g clipPath="url(#face-top)">
                  <g clipPath="url(#wipe-top)">
                    <g transform="translate(80,18) scale(1, 0.571) rotate(45)">
                      <image
                        href="/assets/textures/blocks/grass_block_top.png"
                        x="0"
                        y="0"
                        width="79.2"
                        height="79.2"
                        preserveAspectRatio="none"
                        style={{ imageRendering: 'pixelated' }}
                      />
                      <rect
                        x="0"
                        y="0"
                        width="79.2"
                        height="79.2"
                        fill="#00C878"
                        style={{ mixBlendMode: 'multiply' }}
                      />
                      <rect
                        x="0"
                        y="0"
                        width="79.2"
                        height="79.2"
                        fill="#B6FF5C"
                        fillOpacity="0.18"
                      />
                    </g>
                  </g>
                </g>

                {/* Animated Blueprint Strokes */}
                <motion.path
                  d="M80 18 L136 50 L136 112 L80 144 L24 112 L24 50 Z"
                  stroke="#B6FF5C"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.9 }}
                  animate={{ pathLength: 1, opacity: [0.9, 1, 0.45] }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                />
                <motion.path
                  d="M24 50 L80 82 L136 50 M80 82 L80 144"
                  stroke="#00C878"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.22, ease: 'easeInOut' }}
                />
              </svg>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
