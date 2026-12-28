import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import ServiceBlueprint from '@/components/ServiceBlueprint';
import { SERVICES, type ServiceItem } from '@/lib/innobox-data';

/** Whole card is one link target (44 px minimum guaranteed by card height). */
function ServiceShowcaseCard({
  service,
  variant = 'standard',
}: {
  service: ServiceItem;
  variant?: 'wide' | 'standard';
}) {
  return (
    <Link
      href={`/services#${service.id}`}
      className="group flex h-full flex-col justify-between overflow-hidden rounded-lg bg-bg-cell transition-[transform,opacity] duration-150 active:scale-[0.99] active:opacity-90"
    >
      {service.image ? (
        <div className={`relative w-full bg-bg-2 ${variant === 'wide' ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
          <Image
            src={service.image}
            alt={service.imageAlt ?? service.title}
            fill
            sizes={variant === 'wide' ? '(max-width: 1100px) 100vw, 700px' : '(max-width: 1100px) 100vw, 520px'}
            referrerPolicy="no-referrer"
            className={`object-cover object-center ${
              service.flipImage ? '-scale-x-100' : ''
            }`}
          />
          {service.imageCaption && (
            <span className="absolute bottom-3.5 left-5 rounded-pill bg-scrim px-3 py-1 text-[0.8125rem] text-white">
              {service.imageCaption}
            </span>
          )}
        </div>
      ) : (
        <div className="p-6 pb-0 sm:p-7 sm:pb-0">
          <ServiceBlueprint variant={service.blueprintVariant ?? 'licensing'} />
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="text-balance text-[1.375rem] font-bold leading-[1.2] tracking-[-0.01em] text-label">
            {service.title}
          </h3>
          <p className="prose-measure mt-3 text-[1.0625rem] leading-[1.5] text-label-2">
            {service.summary}
          </p>
        </div>

        <span className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-[1.0625rem] font-semibold text-accent-text">
          <span>View Service</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

export default function ServicesSection() {
  const ideation = SERVICES[0];
  const prototyping = SERVICES[1];
  const commercialization = SERVICES[2];
  const licensing = SERVICES[3];
  const scouting = SERVICES[4];
  const training = SERVICES[5];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 bg-bg-grouped py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1100px] px-4 sm:px-5">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h2
                id="services-heading"
                className="max-w-[28ch] text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.015em] text-label"
              >
                End-to-end support from first idea to real-world adoption.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-[1.0625rem] font-semibold text-accent-text"
            >
              <span>Explore all six services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Unified grid: two wide cards + four standard cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <ServiceShowcaseCard service={ideation} variant="wide" />
          </Reveal>
          <Reveal className="lg:col-span-5">
            <ServiceShowcaseCard service={prototyping} variant="standard" />
          </Reveal>

          <Reveal className="lg:col-span-5">
            <ServiceShowcaseCard service={licensing} variant="standard" />
          </Reveal>
          <Reveal className="lg:col-span-7">
            <ServiceShowcaseCard service={commercialization} variant="wide" />
          </Reveal>

          <Reveal className="lg:col-span-7">
            <ServiceShowcaseCard service={scouting} variant="wide" />
          </Reveal>
          <Reveal className="lg:col-span-5">
            <ServiceShowcaseCard service={training} variant="standard" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
