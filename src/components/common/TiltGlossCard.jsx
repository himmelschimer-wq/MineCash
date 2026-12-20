import React, { useRef, useState } from 'react';

/**
 * Wraps any card with smooth 3D perspective tilt and a cursor-tracking glossy sheen.
 */
export default function TiltGlossCard({
  children,
  className = '',
  maxTilt = 8,
  onClick,
  role,
  tabIndex,
  onKeyDown,
}) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * (maxTilt * 2);
    const rx = -(py - 0.5) * (maxTilt * 2);
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      hovering: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${
          tilt.hovering ? 6 : 0
        }px)`,
        transformStyle: 'preserve-3d',
        transition: tilt.hovering
          ? 'transform 120ms ease-out'
          : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative glossy-3d-surface ${className}`}
    >
      {/* Dynamic cursor-following specular gloss highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-300"
        style={{
          opacity: tilt.hovering ? 1 : 0,
          background: `radial-gradient(circle 280px at ${tilt.gx}% ${tilt.gy}%, rgba(255, 255, 255, 0.16), rgba(182, 255, 92, 0.06) 40%, transparent 72%)`,
        }}
      />
      {children}
    </div>
  );
}
