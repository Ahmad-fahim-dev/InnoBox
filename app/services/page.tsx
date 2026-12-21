import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ServicesExplorer from '@/components/ServicesExplorer';
import ProcessTimeline from '@/components/ProcessTimeline';
import CollaborationCta from '@/components/CollaborationCta';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore InnoBox research and innovation services: ideation, prototyping, commercialization, technology licensing and transfer, scouting, and innovation training.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Solutions Built From Research Rigour."
        description="Six focused capabilities supporting academic researchers, businesses, and innovation leaders across the full lifecycle—from early concept framing to market readiness and internal capability building."
      />
      <ServicesExplorer />
      <ProcessTimeline />
      <CollaborationCta
        heading="Not Sure Where to Begin?"
        description="Tell us about your objective and we will recommend the right starting phase across research, prototyping, or strategic review."
      />
    </>
  );
}
