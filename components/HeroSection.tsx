'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * Hero: centered title, one paragraph, one prominent + one tinted button,
 * a single 22 px-radius photograph (web-build.md › Components: one or two
 * prominent buttons per view; buttons.md › Style).
 */
export default function HeroSection() {
  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[92svh] w-full flex-col justify-center overflow-hidden bg-bg pt-28 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-[1100px] px-4 pb-16 sm:px-5 lg:pb-24">
        {/* Text column */}
        <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
          <p className="text-[0.9375rem] font-medium text-label-2">
            Research &amp; Innovation Consultancy · London, UK
          </p>

          <h1 className="text-balance mt-4 text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.05] tracking-[-0.02em] text-label">
            Where Research
            <br />
            Meets Innovation.
          </h1>

          <p className="prose-measure mt-6 text-[1.0625rem] leading-[1.5] text-label-2 sm:text-[1.125rem]">
            Turning ambitious ideas into meaningful solutions through research,
            technology and collaboration—partnering with academic researchers,
            businesses and innovators.
          </p>

          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <a
              href="#expertise"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-accent-fill px-6 py-2.5 text-[1.0625rem] font-semibold text-white transition-[transform,opacity] duration-150 active:scale-[0.97] active:opacity-85 sm:min-h-[52px] sm:px-7"
            >
              <span>Explore Our Expertise</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-fill-2 px-6 py-2.5 text-[1.0625rem] font-semibold text-accent-text transition-[transform,opacity] duration-150 hover:bg-fill active:scale-[0.97] active:opacity-85 sm:min-h-[52px] sm:px-7"
            >
              <span>Let&apos;s Work Together</span>
            </Link>
          </div>
        </div>

        {/* Single hero photograph */}
        <figure className="mx-auto mt-14 max-w-[1100px] lg:mt-20">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-bg-2 sm:aspect-[16/9]">
            <Image
              src="/images/hero-team.jpg"
              alt="Diverse researchers, engineers, and innovation consultants collaborating around a conference table overlooking London"
              fill
              priority
              sizes="(max-width: 1100px) 100vw, 1100px"
              referrerPolicy="no-referrer"
              className="object-cover object-center"
            />
          </div>
          <figcaption className="mt-3 text-center text-[0.8125rem] text-label-2">
            Illustrative photography · Multidisciplinary research and innovation collaboration
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
