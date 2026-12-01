'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  immediate?: boolean;
  className?: string;
}

/**
 * ScrollReveal: Subtle Entrance Motion
 * Ships visible at rest in SSR and with scripting off (Floor Gate 62),
 * and respects OS prefers-reduced-motion preferences.
 */
export default function ScrollReveal({
  children,
  delay = 0,
  duration = 0.45,
  yOffset = 10,
  immediate = false,
  className = '',
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion || immediate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ willChange: yOffset ? 'transform' : 'auto' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
