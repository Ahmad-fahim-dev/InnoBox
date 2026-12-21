export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  detailPoints: string[];
  deliverables: string[];
  audience: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  flipImage?: boolean;
  blueprintVariant?: 'licensing' | 'scouting' | 'training';
  featuredSpan?: 'wide' | 'standard';
}

export interface ExpertiseItem {
  number: string;
  title: string;
  description: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  outcome: string;
}

export interface StrengthItem {
  number: string;
  title: string;
  description: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export const SITE_INFO = {
  name: 'InnoBox',
  legalName: 'InnoBox Ltd',
  tagline: 'Where Research Meets Innovation.',
  shortDescription:
    'A research and innovation consultancy fulfilling the needs of academic researchers, businesses, and innovators.',
  email: 'contact@innobox.co.uk',
  hours: '10:00 – 18:00 (UK)',
  registeredOffice: '167–169 Great Portland Street, Fifth Floor, London, W1W 5PF, United Kingdom',
  copyrightYear: 2026,
};

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Concept Development',
    description:
      'Refine innovative ideas into well-defined, research-backed concepts ready for practical validation.',
  },
  {
    title: 'Multidisciplinary Teams',
    description:
      'Bring together academics, engineers, and industry specialists across complementary research disciplines.',
  },
  {
    title: 'Market Analysis & Strategy',
    description:
      'In-depth market insights and strategic guidance connecting technical work with real-world adoption.',
  },
  {
    title: 'Collaboration',
    description:
      'Close partnership across the full research lifecycle—from initial inquiry through to impact delivery.',
  },
];

export const EXPERTISE_AREAS: ExpertiseItem[] = [
  {
    number: '01',
    title: 'Artificial Intelligence',
    description:
      'Applied machine learning, intelligent automation, and research-grade model evaluation tailored to practical organisational problems.',
    focusAreas: ['Applied ML Research', 'Model Validation', 'Intelligent Systems'],
    image: '/images/ai-research.jpg',
    imageAlt: 'Three diverse AI researchers and data scientists collaborating over neural graph visualisations at a dark research workstation',
    imageCaption: 'Collaborative AI research and model validation',
  },
  {
    number: '02',
    title: 'Cybersecurity',
    description:
      'Resilient architectures, emerging threat assessment, and security-by-design research supporting critical digital infrastructure.',
    focusAreas: ['Security Architecture', 'Risk Assessment', 'Privacy Engineering'],
    image: '/images/cybersecurity-team.jpg',
    imageAlt: 'Three cybersecurity analysts collaborating around network topology displays in a modern dark operations environment',
    imageCaption: 'Architecture review and threat assessment',
  },
  {
    number: '03',
    title: 'Research and Development',
    description:
      'End-to-end exploratory and applied R&D programmes bridging academic discovery with deployable industrial engineering.',
    focusAreas: ['Feasibility Studies', 'Experimental Design', 'Prototype Engineering'],
    image: '/images/rd-prototyping.jpg',
    imageAlt: 'Three engineers and research scientists calibrating a brushed aluminum and optical glass prototype inside a modern laboratory',
    imageCaption: 'Physical prototyping and laboratory testing',
  },
  {
    number: '04',
    title: 'Impact Analysis and Delivery',
    description:
      'Structured evaluation of research outcomes, technology readiness, and adoption pathways to turn knowledge into measurable value.',
    focusAreas: ['Outcome Evaluation', 'Readiness Reviews', 'Adoption Strategy'],
    image: '/images/about-prism.jpg',
    imageAlt: 'Dark smoked optical glass prism refracting light across structured geometric grid coordinates representing analytical impact evaluation',
    imageCaption: 'Structured evidence and outcome evaluation',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ideation-and-concept-development',
    number: '01',
    title: 'Ideation and Concept Development',
    shortTitle: 'Ideation & Concept',
    summary:
      'Help businesses identify new opportunities and develop products, services, and innovative concepts through research and strategic thinking.',
    description:
      'We conduct structured market research, analyse user and stakeholder needs, and facilitate focused workshops to turn early hypotheses into well-defined, defensible concepts ready for validation.',
    detailPoints: [
      'Opportunity mapping across emerging sectors and adjacent markets',
      'Market research and stakeholder needs analysis',
      'Structured concept framing and feasibility screening',
      'Prioritised innovation roadmaps aligned to business goals',
    ],
    deliverables: ['Opportunity Brief', 'Concept Architecture', 'Feasibility Assessment'],
    audience: 'Founders, R&D teams, and academic spin-outs defining their next direction.',
    image: '/images/concept-workshop.jpg',
    imageAlt: 'Four innovation professionals collaborating beside a frosted glass board covered in workflow sketches and muted sticky notes',
    imageCaption: 'Facilitated brainstorming and concept framing workshop',
    featuredSpan: 'wide',
  },
  {
    id: 'prototyping-and-development',
    number: '02',
    title: 'Prototyping and Development',
    shortTitle: 'Prototyping & Build',
    summary:
      'Transform ideas into practical solutions through prototyping, testing, technology evaluation, and development.',
    description:
      'Once a promising concept is shaped, our multidisciplinary specialists bring it into working form. We build prototypes, evaluate underlying technologies, test assumptions, and refine solutions for real-world readiness.',
    detailPoints: [
      'Rapid proof-of-concept and technical prototype engineering',
      'Rigorous testing and iterative refinement against real constraints',
      'Technology stack evaluation and architecture guidance',
      'Clear progression from lab concept to market-ready build',
    ],
    deliverables: ['Working Prototype', 'Technical Evaluation Report', 'Iteration Plan'],
    audience: 'Organisations moving from validated concept to tangible technical solution.',
    image: '/images/service-prototyping.jpg',
    imageAlt: 'Precision-milled dark anodized aluminum modular hardware blocks layered with sapphire glass representing prototyping',
    imageCaption: 'Modular architecture and technical refinement',
    featuredSpan: 'standard',
  },
  {
    id: 'commercialization-and-launch',
    number: '03',
    title: 'Commercialization and Launch',
    shortTitle: 'Commercialization',
    summary:
      'Help turn developed products and services into market-ready offerings through strategic planning, marketing, and launch support.',
    description:
      'Translating research into market adoption requires disciplined execution. We support go-to-market planning, marketing and sales strategy, team enablement, and partnership building to guide products through launch.',
    detailPoints: [
      'Go-to-market positioning and launch planning',
      'Commercial sales strategy and sales-team enablement',
      'Partner identification and ecosystem relationship building',
      'Post-launch performance review and refinement',
    ],
    deliverables: ['Launch Strategy', 'Partner Target Map', 'Commercial Playbook'],
    audience: 'Technical teams bringing research-backed offerings to market.',
    image: '/images/service-commercialization.jpg',
    imageAlt: 'Ascending monolithic matte-obsidian architectural slabs with cobalt edge light representing commercialization and growth',
    imageCaption: 'Structured progression to market readiness',
    flipImage: true,
    featuredSpan: 'wide',
  },
  {
    id: 'technology-licensing-and-transfer',
    number: '04',
    title: 'Technology Licensing and Transfer',
    shortTitle: 'Licensing & Transfer',
    summary:
      'Support businesses in accessing and transferring relevant technologies to create new opportunities.',
    description:
      'We bridge research institutions and commercial teams by helping organisations identify, evaluate, license, and integrate external intellectual property and specialist technologies cleanly into their operations.',
    detailPoints: [
      'Assessment of licensable technologies and research outputs',
      'Technical diligence and transfer readiness scoping',
      'Collaboration structuring between academia and industry',
      'Practical integration guidance for receiving teams',
    ],
    deliverables: ['Transfer Readiness Scope', 'Technical Diligence Notes', 'Integration Plan'],
    audience: 'Industry leaders and universities enabling knowledge exchange.',
    blueprintVariant: 'licensing',
    featuredSpan: 'standard',
  },
  {
    id: 'technology-scouting',
    number: '05',
    title: 'Technology Scouting',
    shortTitle: 'Technology Scouting',
    summary:
      'Identify and evaluate emerging technologies that may support business and research objectives.',
    description:
      'We scan academic publications, emerging ventures, and applied research ecosystems to uncover technologies aligned with your strategic priorities—filtering signal from noise with evidence-based assessments.',
    detailPoints: [
      'Targeted scanning of emerging research and technical landscapes',
      'Comparative assessment of maturity, fit, and risk',
      'Shortlisting high-potential solutions, partners, and capabilities',
      'Evidence-led briefings to support executive decisions',
    ],
    deliverables: ['Technology Landscape Scan', 'Shortlist Dossier', 'Strategic Briefing'],
    audience: 'Innovation leads seeking visibility into emerging capabilities.',
    image: '/images/service-ideation.jpg',
    imageAlt: 'Unfolding dark geometric graphite polyhedron with fine cobalt illumination representing emerging technology scouting',
    imageCaption: 'Structured evaluation of emerging technologies',
    featuredSpan: 'standard',
  },
  {
    id: 'innovation-training',
    number: '06',
    title: 'Innovation Training',
    shortTitle: 'Innovation Training',
    summary:
      'Provide tailored innovation training and development programs that improve organizational capabilities.',
    description:
      'We design bespoke workshops and capability-building programmes that equip researchers, engineers, and business teams with practical methods to evaluate opportunities, collaborate across disciplines, and innovate consistently.',
    detailPoints: [
      'Bespoke curriculum tailored to organisational context and maturity',
      'Practical workshops spanning ideation through impact assessment',
      'Cross-disciplinary team facilitation for technical and commercial staff',
      'Actionable toolkits teams can apply immediately after sessions',
    ],
    deliverables: ['Custom Programme Design', 'Facilitated Workshops', 'Reference Playbooks'],
    audience: 'Organisations building durable internal research and innovation skills.',
    blueprintVariant: 'training',
    featuredSpan: 'standard',
  },
];

export const WHY_CHOOSE_STRENGTHS: StrengthItem[] = [
  {
    number: '01',
    title: 'Expertise and Experience',
    description:
      'Our consultants bring more than 50 years of cumulative experience across academic research, applied technology, and innovation delivery.',
  },
  {
    number: '02',
    title: 'Multidisciplinary Teams',
    description:
      'Access broad expertise across emerging research fields and industry application areas, assembled specifically around each engagement.',
  },
  {
    number: '03',
    title: 'Research-Focused Approach',
    description:
      'Every recommendation is grounded in structured investigation, critical evaluation, and real-world feasibility rather than hype.',
  },
  {
    number: '04',
    title: 'End-to-End Collaboration',
    description:
      'We work closely beside your team throughout the full lifecycle of a project—from early inception through to delivery and review.',
  },
  {
    number: '05',
    title: 'Reputation and Professional Culture',
    description:
      'Trustworthy, results-oriented consultants who uphold rigorous ethical standards and integrate seamlessly with your organisation.',
  },
];

export const WORKING_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'Understand your needs, challenges, and opportunities through structured research and consultation.',
    outcome: 'Shared problem definition and opportunity map',
  },
  {
    number: '02',
    title: 'Planning',
    description:
      'Develop a clear research and innovation strategy, including scope, timelines, budget, and deliverables.',
    outcome: 'Agreed execution blueprint and milestones',
  },
  {
    number: '03',
    title: 'Execution',
    description:
      'Carry out the agreed research and innovation activities in close collaboration with your team, incorporating ongoing feedback.',
    outcome: 'Iterative prototypes, findings, and outputs',
  },
  {
    number: '04',
    title: 'Delivery',
    description:
      'Deliver final outcomes and support implementation, adoption, and impact evaluation.',
    outcome: 'Measurable handover and real-world readiness',
  },
];

export const COMPANY_VALUES: ValueItem[] = [
  {
    title: 'Innovation',
    description:
      'Committed to developing thoughtful, practical solutions to pressing research and business challenges.',
  },
  {
    title: 'Collaboration',
    description:
      'Working closely with clients, academic partners, and multidisciplinary peers to achieve lasting outcomes.',
  },
  {
    title: 'Integrity',
    description:
      'Upholding the highest standards of ethical conduct, transparency, and evidence-based guidance.',
  },
  {
    title: 'Excellence',
    description:
      'Maintaining rigour across research methodology, technical craft, and strategic communication.',
  },
  {
    title: 'Passion',
    description:
      'Driven by the belief that research and innovation are essential to building a better future.',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Expertise', href: '/#expertise' },
  { label: 'Contact', href: '/contact' },
];
