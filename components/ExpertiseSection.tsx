import Image from 'next/image';
import Reveal from '@/components/Reveal';
import { EXPERTISE_AREAS } from '@/lib/innobox-data';

/** Expertise: wide 2×2 cards on desktop, single column on phones; focus areas as small chips. */
export default function ExpertiseSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="scroll-mt-24 bg-bg py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1100px] px-4 sm:px-5">
        <Reveal>
          <h2
            id="expertise-heading"
            className="max-w-[28ch] text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.015em] text-label"
          >
            Research depth paired with real-world execution.
          </h2>
          <p className="prose-measure mt-4 text-[1.0625rem] leading-[1.5] text-label-2">
            Four core disciplines combining academic investigation, modern
            engineering labs, and evidence-based evaluation.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
          {EXPERTISE_AREAS.map((area) => (
            <Reveal key={area.number} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-lg bg-bg-cell">
                <div className="relative aspect-[16/10] w-full bg-bg-2">
                  <Image
                    src={area.image}
                    alt={area.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 550px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-[1.375rem] font-bold leading-[1.2] tracking-[-0.01em] text-label">
                    {area.title}
                  </h3>
                  <p className="prose-measure mt-3 text-[1.0625rem] leading-[1.5] text-label-2">
                    {area.description}
                  </p>

                  {/* Focus areas as small text chips */}
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
                    {area.focusAreas.map((focus) => (
                      <li
                        key={focus}
                        className="inline-flex items-center rounded-pill bg-fill-2 px-3 py-1.5 text-[0.8125rem] font-medium text-label-2"
                      >
                        {focus}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-[0.8125rem] text-label-2">
                    {area.imageCaption}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
