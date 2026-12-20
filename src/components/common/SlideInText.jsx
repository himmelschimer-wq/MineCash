import React from 'react';
import { motion } from 'framer-motion';

/**
 * Smooth scroll-triggered slide-in text reveal.
 */
export default function SlideInText({
  children,
  direction = 'left',
  delay = 0,
  distance = 40,
  className = '',
  as = 'div',
}) {
  const offset =
    direction === 'left'
      ? { x: -distance, y: 0 }
      : direction === 'right'
      ? { x: distance, y: 0 }
      : direction === 'down'
      ? { x: 0, y: -distance }
      : { x: 0, y: distance };

  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
