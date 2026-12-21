import Image from 'next/image';
import Reveal from '@/components/Reveal';
import { EXPERTISE_AREAS } from '@/lib/innobox-data';

export default function ExpertiseSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="scroll-mt-20 border-t border-white/10 bg-[#050505] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
                Areas of Expertise
              </p>
              <h2
                id="expertise-heading"
                className="mt-5 text-[clamp(2.25rem,4.6vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white text-balance"
              >
                Research depth paired with real-world execution.
              </h2>
            </div>
            <p className="max-w-[44ch] text-[15px] leading-[1.68] text-[#B7B7B7] lg:col-span-5 lg:justify-self-end lg:text-[16px]">
              Four core disciplines combining academic investigation, modern
              engineering labs, and evidence-based evaluation.
            </p>
          </div>
        </Reveal>

        {/* Rich 2×2 editorial photo & 3D grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-20 lg:gap-8">
          {EXPERTISE_AREAS.map((area) => (
            <Reveal key={area.number}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/12 bg-[#121212] transition-colors duration-150 hover:border-white/30 hover:bg-[#161616]">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-black">
                  <Image
                    src={area.image}
                    alt={area.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
                  />
                  <span className="absolute bottom-4 left-5 font-mono text-[12px] tabular-nums tracking-[0.06em] text-white/90">
                    {area.number} — {area.imageCaption}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <h3 className="text-[clamp(1.6rem,2.4vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-white">
                      {area.title}
                    </h3>
                    <p className="mt-3.5 max-w-[50ch] text-[15px] leading-[1.68] text-[#B7B7B7]">
                      {area.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[12px] tracking-[0.02em] text-[#8A8A8A]">
                    {area.focusAreas.join('  ·  ')}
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
