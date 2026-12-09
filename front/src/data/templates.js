export const ACCENT_COLORS = [
  { name: 'Cobalt', value: '#2563EB' },
  { name: 'Slate', value: '#0F172A' },
  { name: 'Teal', value: '#0F766E' },
  { name: 'Indigo', value: '#3730A3' },
  { name: 'Charcoal', value: '#334155' },
];

export const EMPTY_RESUME_DATA = {
  personal: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  references: [],
};

export const SAMPLE_PRODUCT_RESUME = {
  personal: {
    fullName: 'Claire Bennett',
    jobTitle: 'Senior Product Manager',
    email: 'claire.bennett@example.com',
    phone: '+1 (415) 890-3412',
    location: 'San Francisco, CA',
    website: 'clairebennett.io',
    linkedin: 'linkedin.com/in/clairebennett',
  },
  summary:
    'Product leader with 7+ years scaling B2B SaaS workflows and billing infrastructure. Led cross-functional teams of 18 engineers and designers to increase enterprise activation by 34% and reduce onboarding time from 14 days to 48 hours.',
  experience: [
    {
      id: 'exp-1',
      company: 'Northstar Ledger',
      role: 'Senior Product Manager, Core Workflows',
      location: 'San Francisco, CA',
      startDate: 'Mar 2023',
      endDate: 'Present',
      current: true,
      highlights: [
        'Launched multi-currency invoicing engine adopted by 4,200+ mid-market finance teams within two quarters.',
        'Redesigned self-serve workspace setup, lifting Day-7 team retention from 51% to 69%.',
        'Partnered with enterprise sales to close $1.8M in net-new annual recurring revenue.',
      ],
    },
    {
      id: 'exp-2',
      company: 'Harbor Cloud',
      role: 'Product Manager, Developer Experience',
      location: 'Seattle, WA',
      startDate: 'Jun 2020',
      endDate: 'Feb 2023',
      current: false,
      highlights: [
        'Shipped declarative role-based permissions and audit log exports required for SOC 2 enterprise deals.',
        'Cut support ticket volume by 28% through contextual inline validation and interactive API diagnostics.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'University of Washington',
      degree: 'B.S.',
      field: 'Human-Centered Design & Engineering',
      location: 'Seattle, WA',
      startDate: '2014',
      endDate: '2018',
      gpa: '3.85 / 4.0',
    },
  ],
  skills: [
    {
      id: 'sk-1',
      category: 'Product & Strategy',
      items: ['Roadmap Prioritization', 'B2B Pricing', 'PLG Activation', 'User Research', 'SQL Analytics'],
    },
    {
      id: 'sk-2',
      category: 'Tools & Systems',
      items: ['Figma', 'Linear', 'Amplitude', 'Looker', 'Jira', 'Notion'],
    },
  ],
  projects: [
    {
      id: 'prj-1',
      name: 'SaaS Pricing Benchmark Report',
      role: 'Author & Researcher',
      link: 'clairebennett.io/pricing-study',
      startDate: '2024',
      endDate: '2024',
      description: 'Analyzed usage-based packaging models across 120 B2B developer tools.',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'Pragmatic Institute Certified Product Manager',
      issuer: 'Pragmatic Institute',
      date: '2022',
      credentialId: 'PI-44920',
    },
  ],
  languages: [
    { id: 'lang-1', language: 'English', proficiency: 'Native' },
    { id: 'lang-2', language: 'French', proficiency: 'Conversational' },
  ],
  references: [
    {
      id: 'ref-1',
      name: 'Daniel Cho',
      title: 'VP of Product',
      company: 'Northstar Ledger',
      email: 'd.cho@northstar.example',
      phone: '+1 (415) 555-0192',
    },
  ],
};

const SAMPLE_ENGINEERING_RESUME = {
  personal: {
    fullName: 'David Chen',
    jobTitle: 'Staff Software Engineer',
    email: 'david.chen@example.com',
    phone: '+1 (206) 412-8840',
    location: 'New York, NY',
    website: 'davidchen.dev',
    linkedin: 'linkedin.com/in/davidchen-eng',
  },
  summary:
    'Distributed systems engineer specializing in high-throughput JavaScript and Go services, database query optimization, and resilient frontend architecture. Reduced p99 API latency by 62% across global checkout clusters.',
  experience: [
    {
      id: 'exp-e1',
      company: 'Stripeline Infrastructure',
      role: 'Staff Software Engineer',
      location: 'New York, NY',
      startDate: 'Jan 2022',
      endDate: 'Present',
      current: true,
      highlights: [
        'Architected idempotent webhook delivery pipeline processing 45M daily events with 99.995% reliability.',
        'Led monorepo migration across 14 product squads, cutting CI build times from 19m to 4m.',
      ],
    },
    {
      id: 'exp-e2',
      company: 'MetricFlow',
      role: 'Senior Backend Engineer',
      location: 'Boston, MA',
      startDate: 'Aug 2018',
      endDate: 'Dec 2021',
      current: false,
      highlights: [
        'Designed partitioned PostgreSQL ingestion tables handling 1.2B monthly time-series metrics.',
        'Mentored 6 engineers through technical design reviews and production on-call readiness.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-e1',
      institution: 'Cornell University',
      degree: 'M.Eng.',
      field: 'Computer Science',
      location: 'Ithaca, NY',
      startDate: '2016',
      endDate: '2017',
      gpa: '3.9 / 4.0',
    },
  ],
  skills: [
    {
      id: 'sk-e1',
      category: 'Languages',
      items: ['JavaScript', 'Go', 'PostgreSQL', 'SQL', 'Python'],
    },
    {
      id: 'sk-e2',
      category: 'Infrastructure',
      items: ['Node.js', 'React', 'Redis', 'Kubernetes', 'Terraform', 'AWS'],
    },
  ],
  projects: [
    {
      id: 'prj-e1',
      name: 'pg-pulse',
      role: 'Creator & Maintainer',
      link: 'github.com/dchen/pg-pulse',
      startDate: '2023',
      endDate: 'Present',
      description: 'Open-source PostgreSQL lock contention inspector with 2.4k GitHub stars.',
    },
  ],
  certifications: [
    {
      id: 'cert-e1',
      name: 'AWS Certified Solutions Architect — Professional',
      issuer: 'Amazon Web Services',
      date: '2023',
      credentialId: 'AWS-SAP-8821',
    },
  ],
  languages: [
    { id: 'lang-e1', language: 'English', proficiency: 'Native' },
    { id: 'lang-e2', language: 'Mandarin', proficiency: 'Fluent' },
  ],
  references: [],
};

const SAMPLE_ACADEMIC_RESUME = {
  personal: {
    fullName: 'Dr. Hannah Sterling',
    jobTitle: 'Computational Biology Fellow',
    email: 'h.sterling@example.edu',
    phone: '+44 20 7946 0821',
    location: 'London, UK',
    website: 'hannahsterling.org',
    linkedin: 'linkedin.com/in/hannahsterling',
  },
  summary:
    'Postdoctoral researcher investigating single-cell transcriptomics and probabilistic gene regulatory networks. Authored 9 peer-reviewed publications in Nature Methods and Bioinformatics, and co-investigator on £640k MRC research grant.',
  experience: [
    {
      id: 'exp-a1',
      company: 'Imperial College London',
      role: 'Postdoctoral Research Fellow',
      location: 'London, UK',
      startDate: 'Oct 2022',
      endDate: 'Present',
      current: true,
      highlights: [
        'Developed Bayesian spatial deconvolution pipeline benchmarked across 14 human tissue atlases.',
        'Co-supervised 4 PhD candidates and taught graduate seminars on statistical genomics.',
      ],
    },
    {
      id: 'exp-a2',
      company: 'EMBL-EBI Cambridge',
      role: 'Visiting Doctoral Researcher',
      location: 'Cambridge, UK',
      startDate: 'Jan 2020',
      endDate: 'Jun 2021',
      current: false,
      highlights: [
        'Built reproducible Nextflow workflows adopted by 35+ collaborating European laboratories.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-a1',
      institution: 'University of Oxford',
      degree: 'DPhil',
      field: 'Computational Genomics',
      location: 'Oxford, UK',
      startDate: '2018',
      endDate: '2022',
      gpa: '',
    },
    {
      id: 'edu-a2',
      institution: 'University of Edinburgh',
      degree: 'B.Sc. (Hons)',
      field: 'Mathematics & Molecular Biology',
      location: 'Edinburgh, UK',
      startDate: '2014',
      endDate: '2018',
      gpa: 'First Class',
    },
  ],
  skills: [
    {
      id: 'sk-a1',
      category: 'Quantitative Methods',
      items: ['Bayesian Inference', 'Single-Cell RNA-seq', 'Causal Modeling', 'Python', 'R / Bioconductor'],
    },
  ],
  projects: [
    {
      id: 'prj-a1',
      name: 'CellAtlas Benchmark Consortium',
      role: 'Lead Methodologist',
      link: 'doi.org/10.1038/example',
      startDate: '2023',
      endDate: '2024',
      description: 'Published open reference dataset covering 1.4M annotated immune cells.',
    },
  ],
  certifications: [],
  languages: [
    { id: 'lang-a1', language: 'English', proficiency: 'Native' },
    { id: 'lang-a2', language: 'German', proficiency: 'Professional' },
  ],
  references: [
    {
      id: 'ref-a1',
      name: 'Prof. Alistair Finch',
      title: 'Chair of Statistical Genomics',
      company: 'Imperial College London',
      email: 'a.finch@imperial.example',
      phone: '+44 20 7946 0300',
    },
  ],
};

const SAMPLE_DESIGN_RESUME = {
  personal: {
    fullName: 'Maya Lin-Vargas',
    jobTitle: 'Principal Brand & Product Designer',
    email: 'maya@linvargas.studio',
    phone: '+1 (312) 609-4421',
    location: 'Chicago, IL',
    website: 'linvargas.studio',
    linkedin: 'linkedin.com/in/mayalinvargas',
  },
  summary:
    'Design director bridging systematic UI architecture and editorial brand identity. Built multi-product design systems supporting 40+ engineers and led rebrands featured in Typewolf and Communication Arts.',
  experience: [
    {
      id: 'exp-d1',
      company: 'Forma Workspace',
      role: 'Principal Product Designer',
      location: 'Chicago, IL',
      startDate: 'Apr 2022',
      endDate: 'Present',
      current: true,
      highlights: [
        'Unified 3 acquired SaaS products under one accessible React token library, cutting UI QA defects by 46%.',
        'Redesigned interactive canvas onboarding, raising trial-to-paid conversion from 8.2% to 13.7%.',
      ],
    },
    {
      id: 'exp-d2',
      company: 'Studio Kestrel',
      role: 'Senior Visual & Interaction Designer',
      location: 'New York, NY',
      startDate: 'May 2019',
      endDate: 'Mar 2022',
      current: false,
      highlights: [
        'Directed digital flagship launches for fintech and climate-tech Series B startups.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-d1',
      institution: 'Rhode Island School of Design',
      degree: 'B.F.A.',
      field: 'Graphic Design',
      location: 'Providence, RI',
      startDate: '2015',
      endDate: '2019',
      gpa: '',
    },
  ],
  skills: [
    {
      id: 'sk-d1',
      category: 'Design Craft',
      items: ['Design Systems', 'Typography', 'Interaction Design', 'Prototyping', 'WCAG AA Accessibility'],
    },
    {
      id: 'sk-d2',
      category: 'Stack',
      items: ['Figma', 'React', 'Tailwind CSS', 'Framer', 'Three.js'],
    },
  ],
  projects: [
    {
      id: 'prj-d1',
      name: 'Baseline UI Token Spec',
      role: 'System Architect',
      link: 'linvargas.studio/tokens',
      startDate: '2024',
      endDate: '2024',
      description: 'Open Figma-to-CSS variable specification used across 12 enterprise apps.',
    },
  ],
  certifications: [],
  languages: [
    { id: 'lang-d1', language: 'English', proficiency: 'Native' },
    { id: 'lang-d2', language: 'Spanish', proficiency: 'Fluent' },
  ],
  references: [],
};

export const TEMPLATES = [
  {
    id: 'executive-slate',
    name: 'Executive Slate',
    category: 'Professional',
    style: 'Single-column',
    description: 'Balanced single-column hierarchy with crisp hairline dividers and generous breathing room for leadership and product roles.',
    popularity: 98,
    releaseOrder: 4,
    recommendedFor: 'Product Management, Operations, Finance',
    defaultAccent: '#2563EB',
    sampleData: SAMPLE_PRODUCT_RESUME,
  },
  {
    id: 'ats-precision',
    name: 'ATS Precision',
    category: 'ATS-friendly',
    style: 'Single-column',
    description: 'Linear reading order, standard section headers, and zero parser traps engineered for automated applicant tracking systems.',
    popularity: 99,
    releaseOrder: 3,
    recommendedFor: 'Software Engineering, Enterprise Tech, Consulting',
    defaultAccent: '#0F172A',
    sampleData: SAMPLE_ENGINEERING_RESUME,
  },
  {
    id: 'modern-sidebar',
    name: 'Meridian Split',
    category: 'Modern',
    style: 'Two-column',
    description: 'Structured two-column layout separating contact, skills, and languages into a calm left rail alongside career impact.',
    popularity: 95,
    releaseOrder: 6,
    recommendedFor: 'Engineering, Product Design, Growth',
    defaultAccent: '#2563EB',
    sampleData: SAMPLE_ENGINEERING_RESUME,
  },
  {
    id: 'minimal-grid',
    name: 'Swiss Minimal',
    category: 'Minimal',
    style: 'Single-column',
    description: 'Clean Swiss typographic alignment with a dedicated left date column and uncluttered whitespace.',
    popularity: 91,
    releaseOrder: 5,
    recommendedFor: 'Architecture, Strategy, UX Research',
    defaultAccent: '#334155',
    sampleData: SAMPLE_PRODUCT_RESUME,
  },
  {
    id: 'academic-vita',
    name: 'Oxford Vita',
    category: 'Academic',
    style: 'Serif editorial',
    description: 'Traditional serif CV formatting tailored for research fellowships, faculty applications, and doctoral credentials.',
    popularity: 84,
    releaseOrder: 2,
    recommendedFor: 'Academia, Research, Medical & Legal',
    defaultAccent: '#0F172A',
    sampleData: SAMPLE_ACADEMIC_RESUME,
  },
  {
    id: 'studio-folio',
    name: 'Atelier Editorial',
    category: 'Creative',
    style: 'Two-column',
    description: 'Asymmetric editorial header paired with a high-contrast project and experience grid for senior creative talent.',
    popularity: 88,
    releaseOrder: 7,
    recommendedFor: 'Brand Design, Art Direction, Creative Tech',
    defaultAccent: '#0F766E',
    sampleData: SAMPLE_DESIGN_RESUME,
  },
];

export function getTemplateById(id) {
  return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
}

export function calculateResumeCompletion(data) {
  let score = 0;
  const p = data.personal || {};
  if (p.fullName?.trim()) score += 12;
  if (p.jobTitle?.trim()) score += 8;
  if (p.email?.trim()) score += 8;
  if (p.phone?.trim() || p.location?.trim()) score += 7;
  if (data.summary?.trim().length >= 30) score += 15;
  if (data.experience?.length > 0 && data.experience.some((e) => e.company?.trim() && e.role?.trim())) {
    score += 20;
  }
  if (data.education?.length > 0 && data.education.some((e) => e.institution?.trim())) {
    score += 12;
  }
  if (data.skills?.length > 0 && data.skills.some((s) => s.items?.length > 0)) {
    score += 10;
  }
  if (data.projects?.length > 0 || data.certifications?.length > 0) {
    score += 5;
  }
  if (data.languages?.length > 0 || data.references?.length > 0) {
    score += 3;
  }
  return Math.min(100, score);
}
