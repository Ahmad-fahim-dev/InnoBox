import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import WhyChooseUs from '@/components/WhyChooseUs';
import CollaborationCta from '@/components/CollaborationCta';
import { ABOUT_HIGHLIGHTS, COMPANY_VALUES, SERVICES } from '@/lib/innobox-data';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about InnoBox, a research-focused and results-oriented consultancy uniting academic insight and industry innovation.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About InnoBox"
        title="Increasing Business Success Through Research and Technology."
        description="We believe research is the key to understanding the world's most pressing challenges, and innovation is how those insights become real-world solutions."
      />

      {/* Editorial story + prism render */}
      <section className="bg-[#0A0A0A] py-20 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
                  Who We Are
                </p>
                <h2 className="mt-5 text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white text-balance">
                  Experienced researchers and innovators dedicated to lasting impact.
                </h2>
                <div className="mt-6 space-y-5 text-[16px] leading-[1.72] text-[#B8B8B8]">
                  <p>
                    At InnoBox, we provide comprehensive research and innovation
                    services tailored to the specific goals of academic
                    researchers, emerging ventures, and established
                    organisations.
                  </p>
                  <p>
                    Our multidisciplinary team brings deep understanding across
                    diverse industries and academic fields—supporting clients
                    from initial concept development and prototyping through to
                    technology transfer, commercialisation, and training.
                  </p>
                  <p>
                    Beyond commercial engagements, we are committed to giving
                    back by supporting research initiatives and collaborating
                    with non-profit organisations and educational institutions.
                  </p>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/12 pt-8 sm:grid-cols-2">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-[16px] font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#B8B8B8]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6">
              <div className="relative h-full min-h-[360px] w-full overflow-hidden rounded-xl border border-white/12 bg-[#121212] sm:min-h-[460px]">
                <Image
                  src="/images/about-team.jpg"
                  alt="Five experienced academic researchers and senior industry consultants collaborating around a dark research table"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-t border-white/10 bg-black py-20 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="h-full border border-white/12 bg-[#111111] p-8 sm:p-12">
                <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
                  Our Vision
                </p>
                <p className="mt-5 text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.28] tracking-[-0.02em] text-white text-balance">
                  To be a leading provider of research and innovation services
                  that help organisations of all sizes achieve their goals.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full border border-white/12 bg-[#111111] p-8 sm:p-12">
                <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
                  Our Mission
                </p>
                <p className="mt-5 text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.28] tracking-[-0.02em] text-white text-balance">
                  To help clients develop new products and services, refine
                  processes, and grow their markets through rigorous research
                  and practical innovation.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Values */}
          <div className="mt-20 border-t border-white/12 pt-16">
            <Reveal>
              <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
                Our Values
              </p>
              <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] text-white">
                Principles that guide every engagement.
              </h2>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
              {COMPANY_VALUES.map((value, idx) => (
                <Reveal key={value.title} delay={idx * 0.05}>
                  <div className="border-t border-white/15 pt-5">
                    <span className="font-mono text-[11px] tabular-nums text-[#8A8A8A]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.015em] text-white">
                      {value.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#B8B8B8]">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brief services index */}
      <section className="border-t border-white/10 bg-[#0A0A0A] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
                What We Do
              </p>
              <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] text-white">
                Six core innovation services.
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-[14px] font-medium text-white transition-colors hover:text-[#4B8CF0]"
            >
              <span>View full service details</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-0 border-t border-white/12 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group flex items-baseline justify-between gap-4 border-b border-white/12 py-6 transition-colors hover:border-[#3478E5]/60"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[12px] tabular-nums text-[#8A8A8A]">
                    {service.number}
                  </span>
                  <span className="text-[16px] font-medium text-white transition-colors group-hover:text-[#4B8CF0]">
                    {service.title}
                  </span>
                </div>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-[#8A8A8A] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#4B8CF0]"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <CollaborationCta
        heading="Ready to Collaborate?"
        description="Speak with our team about your research objectives, innovation roadmap, or educational partnership."
      />
    </>
  );
}
