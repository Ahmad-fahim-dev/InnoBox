'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import ServiceBlueprint from '@/components/ServiceBlueprint';
import { SERVICES } from '@/lib/innobox-data';

/**
 * Service directory with a pill filter (web-build.md › Components: one
 * prominent choice, 44 px hit areas). Pills use aria-pressed because they
 * filter a list — not tabs, so no tablist/tabpanel roles
 * (controls.md › Best practices; disclosure-controls.md › Best practices).
 */
export default function ServicesExplorer() {
  const [selectedId, setSelectedId] = useState<string>('all');

  // Footer and card links point at /services#<id>; if such a link is used
  // while a filter hides the target, reset the filter and scroll to it.
  // Next.js Link navigations update the URL with pushState, which fires
  // neither hashchange nor popstate, so same-page hash links are handled on
  // click; popstate covers back/forward navigation.
  useEffect(() => {
    const onHashLinkClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest('a');
      if (!anchor || !anchor.hash) return;
      if (anchor.pathname !== window.location.pathname) return;
      if (!SERVICES.some((service) => `#${service.id}` === anchor.hash)) return;
      setSelectedId('all');
      // Scroll after the unfiltered list has rendered.
      requestAnimationFrame(() => {
        document
          .getElementById(anchor.hash.slice(1))
          ?.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
    };
    const onPopState = () => setSelectedId('all');
    document.addEventListener('click', onHashLinkClick);
    window.addEventListener('popstate', onPopState);
    return () => {
      document.removeEventListener('click', onHashLinkClick);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  const visibleServices =
    selectedId === 'all' ? SERVICES : SERVICES.filter((s) => s.id === selectedId);

  const pillBase =
    'inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-pill px-4 text-[0.9375rem] font-semibold transition-[background-color,color,transform,opacity] duration-150 active:scale-[0.97] active:opacity-85';

  return (
    <section
      aria-label="Service directory"
      className="bg-bg py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1100px] px-4 sm:px-5">
        {/* Filter pills */}
        <div
          role="group"
          aria-label="Filter services"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={`${pillBase} ${
              selectedId === 'all'
                ? 'bg-accent-fill text-white'
                : 'bg-fill-2 text-label'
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
                aria-pressed={active}
                onClick={() => setSelectedId(service.id)}
                className={`${pillBase} ${
                  active
                    ? 'bg-accent-fill text-white'
                    : 'bg-fill-2 text-label'
                }`}
              >
                {service.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Detailed service chapters */}
        <div className="mt-12 divide-y divide-separator lg:mt-16">
          {visibleServices.map((service) => {
            const article = (
              <article
                id={service.id}
                className="scroll-mt-28 py-12 first:pt-0 lg:py-16"
              >
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Visual column */}
                  <div className="lg:col-span-5">
                    {service.image ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-bg-2">
                        <Image
                          src={service.image}
                          alt={service.imageAlt ?? service.title}
                          fill
                          sizes="(max-width: 1100px) 100vw, 45vw"
                          referrerPolicy="no-referrer"
                          className={`object-cover ${
                            service.flipImage ? '-scale-x-100' : ''
                          }`}
                        />
                      </div>
                    ) : (
                      <div className="rounded-lg bg-bg-cell p-6 sm:p-8">
                        <ServiceBlueprint variant={service.blueprintVariant ?? 'scouting'} />
                        <p className="prose-measure mt-5 text-[0.9375rem] leading-[1.5] text-label-2">
                          {service.audience}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Narrative column */}
                  <div className="lg:col-span-7">
                    <h2 className="max-w-[26ch] text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.015em] text-label">
                      {service.title}
                    </h2>
                    <p className="prose-measure mt-4 text-[1.0625rem] leading-[1.5] text-label-2">
                      {service.description}
                    </p>

                    <div className="mt-8">
                      <h3 className="text-[0.9375rem] font-semibold text-label">
                        How We Support You
                      </h3>
                      <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                        {service.detailPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-[0.9375rem] leading-[1.5] text-label-2"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.6em] h-px w-3 shrink-0 bg-accent-text"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-[0.8125rem] text-label-2">Typical deliverables</p>
                        <p className="mt-1 text-[0.9375rem] text-label">
                          {service.deliverables.join(' · ')}
                        </p>
                      </div>
                      <Link
                        href="/contact"
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-fill-2 px-5 text-[0.9375rem] font-semibold text-accent-text transition-[transform,opacity] duration-150 active:scale-[0.97] active:opacity-85"
                      >
                        <span>Discuss this service</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
