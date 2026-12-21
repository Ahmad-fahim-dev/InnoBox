'use client';

import { motion } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Zero-delay, compositor-only entrance wrapper.
 * Content remains readable at all scroll speeds (never blank while scrolling up or down)
 * with a crisp 220ms vertical settle triggered ahead of the viewport fold.
 */
export default function Reveal({
  children,
  y = 10,
  className = '',
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0.96, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px 100px 0px' }}
      transition={{
        duration: 0.22,
        delay: 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
