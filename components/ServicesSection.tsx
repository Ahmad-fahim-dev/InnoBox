import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import ServiceBlueprint from '@/components/ServiceBlueprint';
import { SERVICES, type ServiceItem } from '@/lib/innobox-data';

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
      className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-[#121212] transition-colors duration-150 hover:border-white/30 hover:bg-[#171717] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5]"
    >
      {service.image ? (
        <div
          className={`relative w-full overflow-hidden border-b border-white/10 bg-black ${
            variant === 'wide' ? 'aspect-[16/9]' : 'aspect-[4/3]'
          }`}
        >
          <Image
            src={service.image}
            alt={service.imageAlt ?? service.title}
            fill
            sizes={variant === 'wide' ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 1024px) 100vw, 42vw'}
            referrerPolicy="no-referrer"
            className={`object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
              service.flipImage ? '-scale-x-100 group-hover:-scale-x-[1.03]' : ''
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
          />
          {service.imageCaption && (
            <span className="absolute bottom-3.5 left-5 font-mono text-[11px] tracking-[0.04em] text-[#D4D4D4]">
              {service.imageCaption}
            </span>
          )}
        </div>
      ) : (
        <div className="p-6 pb-0 sm:p-8 sm:pb-0">
          <ServiceBlueprint variant={service.blueprintVariant ?? 'licensing'} />
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-9">
        <div>
          <span className="font-mono text-[12px] tabular-nums tracking-[0.08em] text-[#3478E5]">
            {service.number}
          </span>
          <h3 className="mt-3.5 text-[clamp(1.375rem,2.1vw,1.9rem)] font-semibold leading-[1.16] tracking-[-0.025em] text-white text-balance">
            {service.title}
          </h3>
          <p className="mt-3.5 max-w-[52ch] text-[15px] leading-[1.68] text-[#B7B7B7]">
            {service.summary}
          </p>
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
          <span className="text-[13px] font-medium text-white transition-colors duration-150 group-hover:text-[#4B8CF0]">
            View Service
          </span>
          <ArrowRight
            className="h-4 w-4 text-[#B7B7B7] transition-all duration-150 group-hover:translate-x-1 group-hover:text-[#4B8CF0]"
            aria-hidden="true"
          />
        </div>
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
      className="scroll-mt-20 border-t border-white/10 bg-[#0B0B0B] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
                Services
              </p>
              <h2
                id="services-heading"
                className="mt-5 text-[clamp(2.25rem,4.6vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white text-balance"
              >
                End-to-end support from first idea to real-world adoption.
              </h2>
            </div>

            <Link
              href="/services"
              className="group inline-flex w-fit items-center gap-2 border-b border-white/30 pb-1 text-[14px] font-medium text-white transition-colors duration-150 hover:border-[#3478E5] hover:text-[#4B8CF0]"
            >
              <span>Explore all six services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* Asymmetric alternating photographic & 3D composition */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:mt-20 lg:grid-cols-12">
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

          <Reveal className="lg:col-span-6">
            <ServiceShowcaseCard service={scouting} variant="wide" />
          </Reveal>
          <Reveal className="lg:col-span-6">
            <ServiceShowcaseCard service={training} variant="standard" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
