import React, { useMemo } from 'react';
import { useMouseParallax } from '../../hooks/useMouseParallax';

export default function ParticleBackground({ count = 24, className = '', interactive = true }) {
  const cursor = useMouseParallax(interactive ? 1 : 0);

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 37 + 11) % 100}%`,
      top: `${(i * 53 + 19) % 100}%`,
      size: 2 + (i % 4),
      delay: `${(i % 7) * 0.6}s`,
      duration: `${4 + (i % 5) * 1.2}s`,
      isLime: i % 3 === 0,
      // Depth factor creates multi-layered parallax as the cursor moves
      depth: 12 + (i % 5) * 10,
    }));
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Cursor-following volumetric emerald glow */}
      {interactive && (
        <div
          className="absolute top-1/2 left-1/2 w-[520px] h-[520px] rounded-full bg-[#00C878]/10 blur-[110px] transition-transform duration-200 ease-out"
          style={{
            transform: `translate(calc(-50% + ${cursor.x * 140}px), calc(-50% + ${-cursor.y * 110}px))`,
          }}
        />
      )}

      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute transition-transform duration-200 ease-out"
          style={{
            left: p.left,
            top: p.top,
            transform: interactive
              ? `translate3d(${cursor.x * p.depth}px, ${-cursor.y * p.depth}px, 0)`
              : undefined,
          }}
        >
          <span
            className="block rounded-xs animate-float-slow"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.isLime ? '#B6FF5C' : '#00C878',
              opacity: p.isLime ? 0.5 : 0.35,
              boxShadow: `0 0 ${p.size * 4}px ${p.isLime ? '#B6FF5C' : '#00C878'}`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        </div>
      ))}
    </div>
  );
}
