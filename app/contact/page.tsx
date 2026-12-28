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
    title: 'Exploratory Research Sessions',
    description:
      'Discuss an early-stage idea, research question, or technical opportunity with our multidisciplinary consultants.',
  },
  {
    title: 'Project & Proposal Scoping',
    description:
      'Define clear objectives, research methodology, timelines, and deliverables for industry or academic engagements.',
  },
  {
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

      <section className="bg-bg py-20 lg:py-24">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-5">
          <Reveal>
            <h2 className="max-w-[30ch] text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.015em] text-label">
              From exploratory sessions to full impact assessment.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-separator pt-10 md:grid-cols-3">
            {ENGAGEMENT_TOPICS.map((topic, idx) => (
              <Reveal key={topic.title} delay={idx * 0.06}>
                <div>
                  <h3 className="text-[1.0625rem] font-semibold text-label">
                    {topic.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-[1.5] text-label-2">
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
