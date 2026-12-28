'use client';

import { motion } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Brief entrance settle: 0.3 s, standard easing, triggered ahead of the fold.
 * Nearly-transparent start so content never appears to pop or hide
 * (motion.md › Providing feedback: brevity; content must not wait on motion).
 * MotionConfig reducedMotion="user" in MotionProvider strips the transform.
 */
export default function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0.94, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px 80px 0px' }}
      transition={{ duration: 0.3, delay, ease: [0.32, 0.72, 0, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
