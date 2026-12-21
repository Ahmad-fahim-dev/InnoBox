'use client';

import { motion } from 'motion/react';
import Reveal from '@/components/Reveal';
import { WORKING_PROCESS } from '@/lib/innobox-data';

export default function ProcessTimeline() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="scroll-mt-20 border-t border-white/10 bg-[#0B0B0B] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
              Our Working Process
            </p>
            <h2
              id="approach-heading"
              className="mt-5 text-[clamp(2.25rem,4.4vw,4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white text-balance"
            >
              A disciplined path from question to outcome.
            </h2>
          </div>
        </Reveal>

        {/* Desktop horizontal connected timeline with subtle 3D numbered glass tiles */}
        <div className="relative mt-16 hidden lg:mt-20 lg:block">
          <div aria-hidden="true" className="relative h-[1px] w-full bg-white/12">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some', margin: '0px 0px 100px 0px' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-[#3478E5]"
            />
          </div>

          <div className="grid grid-cols-4 items-stretch gap-8">
            {WORKING_PROCESS.map((step) => (
              <Reveal key={step.number} className="relative flex h-full flex-col pt-10">
                <span
                  aria-hidden="true"
                  className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full border border-[#3478E5] bg-[#050505]"
                />
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-b from-[#1A1A1A] to-[#0E0E0E] shadow-[0_12px_28px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.14)]">
                  <span className="font-mono text-[24px] font-medium tabular-nums text-white">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 text-[24px] font-semibold tracking-[-0.02em] text-white">
                  {step.title}
                </h3>
                <p className="mt-3 pb-6 text-[15px] leading-[1.68] text-[#B7B7B7]">
                  {step.description}
                </p>
                <p className="mt-auto border-t border-white/10 pt-4 text-[13px] text-[#8A8A8A]">
                  {step.outcome}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile / tablet vertical connected timeline */}
        <div className="relative mt-14 pl-8 lg:hidden">
          <div aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-[1px] bg-white/12">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 'some', margin: '0px 0px 100px 0px' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="h-full w-full bg-[#3478E5]"
            />
          </div>

          <div className="flex flex-col gap-12">
            {WORKING_PROCESS.map((step) => (
              <Reveal key={step.number} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-2 h-[9px] w-[9px] rounded-full border border-[#3478E5] bg-[#0B0B0B]"
                />
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-white/15 bg-gradient-to-b from-[#1A1A1A] to-[#0E0E0E] shadow-[0_8px_20px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.12)]">
                  <span className="font-mono text-[18px] font-medium tabular-nums text-white">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em] text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-[52ch] text-[15px] leading-[1.65] text-[#B7B7B7]">
                  {step.description}
                </p>
                <p className="mt-3 text-[13px] text-[#8A8A8A]">{step.outcome}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
