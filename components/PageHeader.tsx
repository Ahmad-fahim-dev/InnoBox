'use client';

import { motion } from 'motion/react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-black pb-12 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(52,120,229,0.14)_0%,rgba(52,120,229,0.04)_42%,transparent_72%)]"
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.p
          initial={{ opacity: 0.92, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0.94, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-5xl text-[clamp(2.35rem,4.6vw,4.15rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-white text-balance"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0.94, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-[62ch] text-[16px] leading-[1.65] text-[#B8B8B8] sm:text-[18px]"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
