import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowUpRight, Layers } from 'lucide-react';

/**
 * 2D/Glassmorphic card UI reused in both 3D Html space and mobile fallback grid.
 */
export function ModCardContent({ mod, onSelect, compact = false }) {
  return (
    <div
      onClick={() => onSelect(mod)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(mod);
        }
      }}
      className={`group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer select-none transition-colors duration-200 bg-gradient-to-br from-[#14241C] via-[#0D1A13] to-[#08100B] border border-[#00C878]/35 hover:border-[#B6FF5C]/85 shadow-[0_14px_32px_rgba(0,0,0,0.7)] hover:shadow-[0_0_28px_rgba(0,200,120,0.35)] ${
        compact ? 'w-full' : 'w-[244px]'
      }`}
    >
      {/* Top Window Chrome Bar (inspired by Reference Image 2) */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#050B08]/70 border-b border-[#00C878]/20">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#00C878]" />
          <span className="w-2 h-2 rounded-full bg-[#B6FF5C]/70" />
          <span className="w-2 h-2 rounded-full bg-[#9AA89E]/40" />
        </div>
        <span className="font-mono-tech text-[10px] tracking-widest text-[#B6FF5C] uppercase">
          {mod.loader}
        </span>
      </div>

      {/* Mod Artwork */}
      <div className="relative h-28 w-full overflow-hidden bg-[#050B08]">
        <img
          src={mod.image}
          alt={mod.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101C16] via-transparent to-transparent" />
        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#050B08]/85 border border-[#00C878]/40 font-mono-tech text-[9px] tracking-wider text-[#00C878] uppercase">
          {mod.badge}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-3.5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono-tech uppercase tracking-wider text-[#9AA89E] mb-1">
            <Layers className="w-3 h-3 text-[#00C878]" />
            <span>{mod.category}</span>
          </div>
          <h3 className="font-heading font-bold text-base text-[#F3F7F2] group-hover:text-[#B6FF5C] transition-colors leading-tight">
            {mod.name}
          </h3>
          <p className="mt-1.5 text-xs text-[#9AA89E] line-clamp-2 leading-relaxed">
            {mod.shortDescription}
          </p>
        </div>

        <div className="mt-3 pt-2.5 border-t border-[#00C878]/15 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#00C878]/15 group-hover:bg-[#00C878] text-[#B6FF5C] group-hover:text-[#050B08] font-heading font-semibold text-[11px] transition-colors">
            View Details
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
          <span className="font-mono-tech font-bold text-xs text-[#B6FF5C] px-2 py-0.5 rounded-md bg-[#050B08]/75 border border-[#00C878]/35">
            {mod.price}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * 3D floating mod card rendered inside React Three Fiber.
 */
export default function ModCard({ mod, onSelect }) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    // Gentle vertical float without horizontal drift so V-alignment stays crisp
    const floatY = Math.sin(t * mod.floatSpeed + mod.floatOffset) * 0.09;
    g.position.x = mod.position[0];
    g.position.y = mod.position[1] + floatY;
    g.position.z = THREE.MathUtils.lerp(
      g.position.z,
      mod.position[2] + (hovered ? 0.45 : 0),
      dt * 6
    );

    const targetRotY = mod.rotation[1] + state.pointer.x * 0.08;
    const targetRotX = mod.rotation[0] - state.pointer.y * 0.05;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetRotY, dt * 4);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetRotX, dt * 4);

    const targetScale = hovered ? 1.07 : 1;
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, targetScale, dt * 7));
  });

  return (
    <group
      ref={groupRef}
      position={mod.position}
      rotation={mod.rotation}
    >
      <Html
        transform
        distanceFactor={3.0}
        zIndexRange={[20, 0]}
        style={{ pointerEvents: 'auto' }}
      >
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <ModCardContent mod={mod} onSelect={onSelect} />
        </div>
      </Html>
    </group>
  );
}
