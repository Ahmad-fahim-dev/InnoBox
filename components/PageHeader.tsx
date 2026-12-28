'use client';

import { motion } from 'motion/react';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
}

/**
 * Interior page opener: large title + short description only.
 * No glow, no eyebrow that repeats the page name (design decision —
 * the title already names the page; Simplicity principle).
 */
export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className="bg-bg pb-12 pt-28 sm:pb-16 sm:pt-36 lg:pb-20">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-5">
        <motion.h1
          initial={{ opacity: 0.94, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          className="max-w-[24ch] text-balance text-[clamp(2.5rem,5.5vw,4.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-label"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0.94, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05, ease: [0.32, 0.72, 0, 1] }}
          className="prose-measure mt-5 text-[1.0625rem] leading-[1.5] text-label-2 sm:text-[1.125rem]"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
