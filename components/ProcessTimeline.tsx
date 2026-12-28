'use client';

import { motion } from 'motion/react';
import Reveal from '@/components/Reveal';
import { WORKING_PROCESS } from '@/lib/innobox-data';

/**
 * The signature element: the node-and-link motif from the InnoBox logo,
 * used only here. Numbering is kept — these four steps are a true sequence.
 * The one orchestrated moment: the connector draws through the four nodes
 * once, 0.35 s; shown statically under reduced motion (motion.md).
 */
export default function ProcessTimeline() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="scroll-mt-24 bg-bg-grouped py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1100px] px-4 sm:px-5">
        <Reveal>
          <h2
            id="approach-heading"
            className="max-w-[26ch] text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.015em] text-label"
          >
            A disciplined path from question to outcome.
          </h2>
        </Reveal>

        {/* Desktop: horizontal connected nodes */}
        <div className="relative mt-14 hidden lg:mt-16 lg:block">
          <div aria-hidden="true" className="absolute left-0 right-0 top-5 h-[2px]">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some', margin: '0px 0px 80px 0px' }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-accent"
            />
            {/* Static fallback line for reduced motion */}
            <div className="absolute inset-0 h-full w-full bg-accent opacity-0 motion-reduce:opacity-100" />
          </div>

          <div className="relative grid grid-cols-4 items-stretch gap-8">
            {WORKING_PROCESS.map((step) => (
              <Reveal key={step.number} className="relative flex h-full flex-col pt-12">
                {/* Node: filled circle with inner dot, echoing the logo mark */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent bg-bg-grouped"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                </span>
                <span className="text-[0.8125rem] font-semibold tabular-nums text-accent-text">
                  {step.number}
                </span>
                <h3 className="mt-2 text-[1.25rem] font-bold tracking-[-0.01em] text-label">
                  {step.title}
                </h3>
                <p className="prose-measure mt-2.5 text-[1.0625rem] leading-[1.5] text-label-2">
                  {step.description}
                </p>
                <p className="mt-auto pt-4 text-[0.875rem] leading-[1.4] text-label-2">
                  {step.outcome}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile / tablet: vertical connected nodes */}
        <div className="relative mt-12 pl-10 lg:hidden">
          <div aria-hidden="true" className="absolute bottom-3 left-5 top-3 w-[2px]">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 'some', margin: '0px 0px 80px 0px' }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="h-full w-full bg-accent"
            />
            <div className="absolute inset-0 h-full w-full bg-accent opacity-0 motion-reduce:opacity-100" />
          </div>

          <div className="flex flex-col gap-10">
            {WORKING_PROCESS.map((step) => (
              <Reveal key={step.number} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-10 top-0.5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent bg-bg-grouped"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                </span>
                <span className="text-[0.8125rem] font-semibold tabular-nums text-accent-text">
                  {step.number}
                </span>
                <h3 className="mt-1.5 text-[1.25rem] font-bold tracking-[-0.01em] text-label">
                  {step.title}
                </h3>
                <p className="prose-measure mt-2 text-[1.0625rem] leading-[1.5] text-label-2">
                  {step.description}
                </p>
                <p className="mt-3 text-[0.875rem] leading-[1.4] text-label-2">
                  {step.outcome}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
