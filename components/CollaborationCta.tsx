import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

interface CollaborationCtaProps {
  heading?: string;
  description?: string;
}

export default function CollaborationCta({
  heading = "Let's Turn Your Next Idea Into Impact.",
  description = "Let's bring research, expertise and innovation together to turn your next challenge into an opportunity.",
}: CollaborationCtaProps) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden border-t border-white/10 bg-black py-28 lg:py-40"
    >
      {/* Background abstract horizon render */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/cta-horizon.jpg"
          alt="Brushed dark titanium optical ribbons receding across a pitch-black horizon"
          fill
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-bottom opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-black/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-12">
        <Reveal>
          <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
            Collaboration
          </p>
          <h2
            id="cta-heading"
            className="mx-auto mt-5 max-w-4xl text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white text-balance"
          >
            {heading}
          </h2>
          <p className="mx-auto mt-6 max-w-[52ch] text-[16px] leading-[1.68] text-[#D4D4D4] sm:text-[18px]">
            {description}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 whitespace-nowrap bg-white px-7 py-3.5 text-[14px] font-semibold text-black transition-colors duration-200 hover:bg-[#3478E5] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5] sm:w-auto"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-[52px] w-full items-center justify-center whitespace-nowrap border border-white/25 bg-black/50 px-7 py-3.5 text-[14px] font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5] sm:w-auto"
            >
              Explore Our Services
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
