import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

interface CollaborationCtaProps {
  heading?: string;
  description?: string;
}

/**
 * CTA: dark photographic panel with scrim in both appearances, so text
 * contrast stays ≥ 4.5:1 regardless of system theme (accessibility.md › Vision).
 */
export default function CollaborationCta({
  heading = "Let's Turn Your Next Idea Into Impact.",
  description = "Let's bring research, expertise and innovation together to turn your next challenge into an opportunity.",
}: CollaborationCtaProps) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-bg py-24 lg:py-32"
    >
      {/* Background horizon render + scrim */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/cta-horizon.jpg"
          alt=""
          fill
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-scrim" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1100px] px-4 text-center sm:px-5">
        <Reveal>
          <h2
            id="cta-heading"
            className="mx-auto max-w-[26ch] text-balance text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.015em] text-white"
          >
            {heading}
          </h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-[1.0625rem] leading-[1.5] text-white/90 sm:text-[1.125rem]">
            {description}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-md bg-white px-7 py-2.5 text-[1.0625rem] font-semibold text-[#1a1a1a] transition-[transform,opacity] duration-150 active:scale-[0.97] active:opacity-85 sm:w-auto sm:min-h-[52px]"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-md border border-white/40 bg-black/40 px-7 py-2.5 text-[1.0625rem] font-semibold text-white transition-[transform,opacity] duration-150 active:scale-[0.97] active:opacity-85 sm:w-auto sm:min-h-[52px]"
            >
              Explore Our Services
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
