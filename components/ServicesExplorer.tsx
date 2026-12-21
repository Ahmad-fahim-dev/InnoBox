'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import ServiceBlueprint from '@/components/ServiceBlueprint';
import { SERVICES } from '@/lib/innobox-data';

export default function ServicesExplorer() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleServices =
    selectedId === 'all' ? SERVICES : SERVICES.filter((s) => s.id === selectedId);

  return (
    <section
      aria-label="Service directory"
      className="bg-black py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Interactive filter bar */}
        <div
          role="tablist"
          aria-label="Filter services"
          className="flex gap-2 overflow-x-auto border-b border-white/12 pb-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={`shrink-0 whitespace-nowrap px-4 py-2.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3478E5] ${
              selectedId === 'all'
                ? 'bg-white text-black'
                : 'border border-white/15 text-[#B8B8B8] hover:border-white/35 hover:text-white'
            }`}
          >
            All Services ({SERVICES.length})
          </button>
          {SERVICES.map((service) => {
            const active = selectedId === service.id;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(service.id)}
                className={`shrink-0 whitespace-nowrap px-4 py-2.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3478E5] ${
                  active
                    ? 'bg-[#3478E5] text-white'
                    : 'border border-white/15 text-[#B8B8B8] hover:border-white/35 hover:text-white'
                }`}
              >
                {service.number}. {service.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Detailed service chapters */}
        <div className="divide-y divide-white/12">
          {visibleServices.map((service, idx) => {
            const article = (
              <article
                id={service.id}
                className="group scroll-mt-28 py-16 lg:py-24"
              >
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Visual column */}
                  <div
                    className={`lg:col-span-5 ${
                      idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {service.image ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/12 bg-[#0B0B0B] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                        <Image
                          src={service.image}
                          alt={service.imageAlt ?? service.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          referrerPolicy="no-referrer"
                          className={`object-cover transition-transform duration-300 ease-out group-hover:scale-[1.025] ${
                            service.flipImage ? '-scale-x-100 group-hover:-scale-x-[1.025]' : ''
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                        />
                      </div>
                    ) : (
                      <div className="rounded-xl border border-white/12 bg-[#121212] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-8">
                        <ServiceBlueprint variant={service.blueprintVariant ?? 'scouting'} />
                        <p className="mt-5 text-[13px] leading-[1.6] text-[#8A8A8A]">
                          {service.audience}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Narrative column */}
                  <div
                    className={`lg:col-span-7 ${
                      idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <p className="font-mono text-[13px] tabular-nums tracking-[0.08em] text-[#3478E5]">
                      Service {service.number}
                    </p>
                    <h2 className="mt-4 text-[clamp(1.875rem,3.4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white text-balance">
                      {service.title}
                    </h2>
                    <p className="mt-5 max-w-[58ch] text-[16px] leading-[1.7] text-[#D4D4D4] sm:text-[17px]">
                      {service.description}
                    </p>

                    <div className="mt-8 border-t border-white/12 pt-7">
                      <h3 className="font-mono text-[12px] tracking-[0.06em] text-[#8A8A8A]">
                        How We Support You
                      </h3>
                      <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                        {service.detailPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#B7B7B7]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-[1px] w-3 shrink-0 bg-[#3478E5]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-col gap-5 border-t border-white/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-[12px] text-[#8A8A8A]">Typical deliverables</p>
                        <p className="mt-1 text-[13px] text-[#D4D4D4]">
                          {service.deliverables.join(' · ')}
                        </p>
                      </div>
                      <Link
                        href="/contact"
                        className="group/btn inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 border border-white/25 px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-200 hover:border-[#3478E5] hover:bg-[#3478E5]"
                      >
                        <span>Discuss this service</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );

            return selectedId === 'all' ? (
              <Reveal key={service.id}>
                {article}
              </Reveal>
            ) : (
              <div key={service.id}>{article}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
