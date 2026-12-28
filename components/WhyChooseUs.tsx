import Reveal from '@/components/Reveal';
import { WHY_CHOOSE_STRENGTHS } from '@/lib/innobox-data';

/** Why choose: grouped list (title + description), no numbering. */
export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="bg-bg py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1100px] px-4 sm:px-5">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <h2
                id="why-heading"
                className="max-w-[26ch] text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.015em] text-label"
              >
                Research-Driven Thinking. Practical Innovation. Meaningful Results.
              </h2>
              <p className="prose-measure mt-5 text-[1.0625rem] leading-[1.5] text-label-2">
                A research-focused, results-oriented consultancy built to partner
                closely with both academic leaders and commercial teams.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <ul className="overflow-hidden rounded-lg bg-bg-cell">
                {WHY_CHOOSE_STRENGTHS.map((strength, idx) => (
                  <li
                    key={strength.number}
                    className={`px-5 py-5 sm:px-7 sm:py-6 ${
                      idx > 0 ? 'border-t border-separator' : ''
                    }`}
                  >
                    <h3 className="text-[1.0625rem] font-semibold text-label">
                      {strength.title}
                    </h3>
                    <p className="prose-measure mt-1.5 text-[0.9375rem] leading-[1.5] text-label-2">
                      {strength.description}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
