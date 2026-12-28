import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { ABOUT_HIGHLIGHTS } from '@/lib/innobox-data';

/** About: image and text side by side; highlights as a grouped list, no numbering. */
export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 bg-bg-grouped py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1100px] px-4 sm:px-5">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Photograph */}
          <Reveal>
            <figure>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-bg-2">
                <Image
                  src="/images/about-team.jpg"
                  alt="Five experienced academic researchers and senior consultants discussing research documents around a dark table"
                  fill
                  sizes="(max-width: 1100px) 100vw, 550px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-[center_35%]"
                />
              </div>
              <figcaption className="mt-3 text-[0.8125rem] leading-relaxed text-label-2">
                Academic researchers, experienced consultants, and industry
                specialists working together across disciplines.
              </figcaption>
            </figure>
          </Reveal>

          {/* Narrative + grouped highlights */}
          <div className="flex flex-col">
            <Reveal>
              <h2
                id="about-heading"
                className="text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.015em] text-label"
              >
                A Highly Qualified Team with Decades of Professional Experience.
              </h2>
              <p className="prose-measure mt-5 text-[1.0625rem] leading-[1.5] text-label-2">
                InnoBox brings together research expertise, multidisciplinary
                thinking and innovative technology to help organisations
                explore opportunities, develop practical concepts and create
                solutions with meaningful real-world impact.
              </p>
            </Reveal>

            {/* Grouped list */}
            <Reveal className="mt-9">
              <ul className="overflow-hidden rounded-lg bg-bg-cell">
                {ABOUT_HIGHLIGHTS.map((item, idx) => (
                  <li
                    key={item.title}
                    className={`px-5 py-4 ${idx > 0 ? 'border-t border-separator' : ''}`}
                  >
                    <h3 className="text-[1.0625rem] font-semibold text-label">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[0.9375rem] leading-[1.5] text-label-2">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-8">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center gap-2 text-[1.0625rem] font-semibold text-accent-text"
              >
                <span>Learn more about our people &amp; mission</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
