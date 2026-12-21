import Reveal from '@/components/Reveal';
import { WHY_CHOOSE_STRENGTHS } from '@/lib/innobox-data';

export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="border-t border-white/10 bg-black py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
                Why Choose InnoBox
              </p>
              <h2
                id="why-heading"
                className="mt-5 text-[clamp(2.15rem,4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white text-balance"
              >
                Research-Driven Thinking. Practical Innovation. Meaningful Results.
              </h2>
              <p className="mt-6 max-w-[42ch] text-[16px] leading-[1.68] text-[#B8B8B8]">
                A research-focused, results-oriented consultancy built to partner
                closely with both academic leaders and commercial teams.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-white/12">
              {WHY_CHOOSE_STRENGTHS.map((strength, idx) => (
                <Reveal key={strength.number} delay={idx * 0.05}>
                  <div className="grid grid-cols-1 gap-3 border-b border-white/12 py-8 sm:grid-cols-12 sm:gap-6 sm:py-10">
                    <span className="font-mono text-[12px] tabular-nums text-[#8A8A8A] sm:col-span-2 sm:pt-1.5">
                      {strength.number}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white sm:text-[24px]">
                        {strength.title}
                      </h3>
                      <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.68] text-[#B8B8B8] sm:text-[16px]">
                        {strength.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
