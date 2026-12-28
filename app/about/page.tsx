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
      <section className="bg-bg-grouped py-20 lg:py-28">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-5">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="flex flex-col justify-between lg:col-span-6">
              <div>
                <h2 className="max-w-[24ch] text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.015em] text-label">
                  Experienced researchers and innovators dedicated to lasting impact.
                </h2>
                <div className="prose-measure mt-6 space-y-5 text-[1.0625rem] leading-[1.55] text-label-2">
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

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-separator pt-8 sm:grid-cols-2">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-[1.0625rem] font-semibold text-label">
                      {item.title}
                    </h3>
                    <p className="prose-measure mt-1.5 text-[0.9375rem] leading-[1.5] text-label-2">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6">
              <div className="relative h-full min-h-[360px] w-full overflow-hidden rounded-lg bg-bg-2 sm:min-h-[460px]">
                <Image
                  src="/images/about-team.jpg"
                  alt="Five experienced academic researchers and senior industry consultants collaborating around a dark research table"
                  fill
                  sizes="(max-width: 1100px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-bg py-20 lg:py-28">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-5">
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-2">
            <Reveal>
              <div className="border-t border-separator pt-6">
                <h2 className="text-[0.9375rem] font-semibold text-label-2">
                  Our Vision
                </h2>
                <p className="mt-4 max-w-[32ch] text-balance text-[1.375rem] font-semibold leading-[1.3] tracking-[-0.01em] text-label">
                  To be a leading provider of research and innovation services
                  that help organisations of all sizes achieve their goals.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="border-t border-separator pt-6">
                <h2 className="text-[0.9375rem] font-semibold text-label-2">
                  Our Mission
                </h2>
                <p className="mt-4 max-w-[34ch] text-balance text-[1.375rem] font-semibold leading-[1.3] tracking-[-0.01em] text-label">
                  To help clients develop new products and services, refine
                  processes, and grow their markets through rigorous research
                  and practical innovation.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Values */}
          <div className="mt-20 border-t border-separator pt-16">
            <Reveal>
              <h2 className="max-w-[30ch] text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.015em] text-label">
                Principles that guide every engagement.
              </h2>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
              {COMPANY_VALUES.map((value, idx) => (
                <Reveal key={value.title} delay={idx * 0.05}>
                  <div className="border-t border-separator pt-5">
                    <h3 className="text-[1.0625rem] font-semibold text-label">
                      {value.title}
                    </h3>
                    <p className="mt-2.5 text-[0.9375rem] leading-[1.5] text-label-2">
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
      <section className="bg-bg-grouped py-20 lg:py-24">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-5">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="max-w-[26ch] text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.015em] text-label">
                Six core innovation services.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-[1.0625rem] font-semibold text-accent-text"
            >
              <span>View full service details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 border-t border-separator sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group flex min-h-[64px] items-center justify-between gap-4 border-b border-separator py-5"
              >
                <span className="text-[1.0625rem] font-medium text-label transition-colors duration-150 group-hover:text-accent-text">
                  {service.title}
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-label-3 transition-colors duration-150 group-hover:text-accent-text"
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
