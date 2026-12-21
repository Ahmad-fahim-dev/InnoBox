import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { ABOUT_HIGHLIGHTS } from '@/lib/innobox-data';

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-white/10 bg-[#0B0B0B] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Landscape editorial team photograph with subtle 3D blue glass accent frame */}
          <Reveal className="lg:col-span-6 lg:order-1">
            <div className="relative">
              {/* Offset subtle 3D cobalt frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -left-3 hidden h-full w-full rounded-xl border border-[#3478E5]/25 sm:block"
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/12 bg-[#121212]">
                <Image
                  src="/images/about-team.jpg"
                  alt="Five experienced academic researchers and senior consultants discussing research documents around a dark table"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-[center_35%] transition-transform duration-300 ease-out hover:scale-[1.025]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="max-w-[44ch] text-[13px] leading-[1.5] text-[#E5E5E5]">
                    Academic researchers, experienced consultants, and industry
                    specialists working together across disciplines.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial storytelling & core capabilities */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:order-2">
            <div>
              <Reveal>
                <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
                  About InnoBox
                </p>
                <h2
                  id="about-heading"
                  className="mt-5 text-[clamp(2.25rem,4.4vw,3.9rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white text-balance"
                >
                  A Highly Qualified Team with Decades of Professional Experience.
                </h2>
                <p className="mt-7 max-w-[54ch] text-[16px] leading-[1.7] text-[#B7B7B7] sm:text-[18px]">
                  InnoBox brings together research expertise, multidisciplinary
                  thinking and innovative technology to help organisations
                  explore opportunities, develop practical concepts and create
                  solutions with meaningful real-world impact.
                </p>
              </Reveal>

              {/* Editorial hairline pillar list */}
              <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-white/12 pt-10 sm:grid-cols-2">
                {ABOUT_HIGHLIGHTS.map((item, idx) => (
                  <Reveal key={item.title}>
                    <div className="flex flex-col">
                      <span className="font-mono text-[11px] tabular-nums text-[#8A8A8A]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-2.5 text-[18px] font-semibold tracking-[-0.015em] text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.65] text-[#B7B7B7]">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal className="mt-12">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-white transition-colors duration-150 hover:text-[#4B8CF0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5]"
              >
                <span>Learn more about our people &amp; mission</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
