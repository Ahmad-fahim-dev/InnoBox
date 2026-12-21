import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ContactSection from '@/components/ContactSection';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with InnoBox for research collaborations, technology scouting, prototyping, commercialization, and innovation training enquiries.',
};

const ENGAGEMENT_TOPICS = [
  {
    number: '01',
    title: 'Exploratory Research Sessions',
    description:
      'Discuss an early-stage idea, research question, or technical opportunity with our multidisciplinary consultants.',
  },
  {
    number: '02',
    title: 'Project & Proposal Scoping',
    description:
      'Define clear objectives, research methodology, timelines, and deliverables for industry or academic engagements.',
  },
  {
    number: '03',
    title: 'Impact Assessment & Training',
    description:
      'Evaluate existing research outputs or commission bespoke innovation training tailored to your team.',
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's Build Something Meaningful."
        description="We welcome enquiries from academic researchers, businesses, non-profits, and educators exploring new opportunities in research and innovation."
      />

      <ContactSection compactHeading />

      <section className="border-t border-white/10 bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
              How We Can Help
            </p>
            <h2 className="mt-4 max-w-2xl text-[clamp(1.85rem,3vw,2.75rem)] font-semibold tracking-[-0.03em] text-white text-balance">
              From exploratory sessions to full impact assessment.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/12 pt-10 md:grid-cols-3">
            {ENGAGEMENT_TOPICS.map((topic, idx) => (
              <Reveal key={topic.number} delay={idx * 0.06}>
                <div>
                  <span className="font-mono text-[12px] tabular-nums text-[#8A8A8A]">
                    {topic.number}
                  </span>
                  <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.015em] text-white">
                    {topic.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.68] text-[#B8B8B8]">
                    {topic.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
