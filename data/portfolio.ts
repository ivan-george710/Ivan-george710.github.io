// Shared identity for portfolio content, the business card, and its vCard export.
export const person = {
  name: 'Ivan George', email: 'georgeivan554@gmail.com',
  firstName: 'Ivan', lastName: 'George', title: 'Founder / Engineer / Builder',
  phone: '+917907129175', phoneDisplay: '+91 7907129175',
  github: 'https://github.com/Ivan-george710',
  linkedin: 'https://www.linkedin.com/in/ivan-george-90455028a/',
  resume: '/documents/ivan-george-resume.pdf',
  statement: 'I build what I believe should exist.',
  intro: 'Software, startups, and communities — built from the ground up.',
};

export const navigation = [
  { label: 'Home', href: '/' }, { label: 'About', href: '/about' },
  { label: 'Ventures', href: '/#ventures' }, { label: 'Engineering', href: '/projects' },
  { label: 'Leadership', href: '/leadership' }, { label: 'Academics', href: '/#academics' },
  { label: 'Contact', href: '/contact' },
];

export const disciplines = [
  { n: '01', title: 'The founder.', text: 'Finding a problem worth solving. Turning research into a product, building the team around it, and putting the idea in front of the people it is meant to help.' },
  { n: '02', title: 'The engineer.', text: 'Working through the entire system: the interface, the data, the permissions, and the intelligence behind it. Learning what the problem needs, then building it.' },
  { n: '03', title: 'The leader.', text: 'Making room for people to do good work. Coordinating events, developing partnerships, and helping a technical community move from plans to execution.' },
];

export type Chapter = { title: string; text: string };
export type Work = {
  slug: string; title: string; category: string; year: string; status: string;
  role: string; summary: string; headline: string; stack: string[];
  chapters: Chapter[]; architecture: string[]; kind: 'arc' | 'carbon' | 'security' | 'events' | 'interview' | 'structure';
  website?: string;
};

export const ventures: Work[] = [
  {
    slug: 'arc', title: 'ARC', category: 'Fitness technology / AI', year: '2026 — Present',
    status: 'In development · V-Nest incubation', role: 'Co-Founder', kind: 'arc', website: 'https://arclife.co.in',
    headline: 'Built for the long run.',
    summary: 'A lifelong adaptive fitness partner. Bringing training, nutrition, and recovery into one connected experience that can evolve with the person using it.',
    stack: ['Flutter', 'Supabase', 'Personalization', 'AI-assisted experiences'],
    architecture: ['Personalized onboarding', 'Profile & preferences', 'Adaptive training / nutrition / recovery', 'Progress & feedback'],
    chapters: [
      { title: 'The problem', text: 'Consistency is hard when training, nutrition, and recovery live in disconnected tools. Planning becomes another task, and generic advice rarely reflects the whole person.' },
      { title: 'The idea', text: 'ARC is being built as a lifelong adaptive fitness partner: a unified view of the fitness journey, with guidance that responds to preferences, progress, and changing needs.' },
      { title: 'The build', text: 'The product combines a Flutter mobile frontend with Supabase authentication and database workflows. Personalized onboarding and structured profiles provide the context for adaptive workout planning, exercise alternatives, nutrition guidance, and progress tracking.' },
      { title: 'The venture', text: 'I am one of four co-founders. ARC has been accepted for incubation under V-Nest at VIT Chennai. The product is under active development; it is an early-stage venture, with no commercial launch or subscriber claims.' },
      { title: 'The decisions', text: 'The product direction starts with structured user context rather than a disconnected set of AI features. Training, nutrition, and recovery need a shared understanding of the user. Recovery and rehabilitation experiences remain a product area in development.' },
      { title: 'What comes next', text: 'Keep connecting the core experiences, refine the onboarding, and test whether the product helps people make their next training decision with less friction.' },
    ],
  },
  {
    slug: 'carbonctrl', title: 'CarbonCTRL', category: 'Climate technology / Carbon intelligence', year: '2025 — 2026',
    status: 'Early product & market validation', role: 'Founder & CEO', kind: 'carbon', headline: 'Make the invisible actionable.',
    summary: 'An early-stage carbon intelligence venture exploring how energy data can reveal avoidable emissions and lead to practical sustainability decisions.',
    stack: ['ESP32 / IoT', 'Python', 'Energy monitoring', 'Emission analytics', 'ML / RL exploration'],
    architecture: ['Energy consumption', 'ESP32 / monitoring', 'Emission analytics', 'Actionable dashboard'],
    chapters: [
      { title: 'The problem', text: 'Organizations that do not directly produce industrial emissions still consume energy. Understanding where that consumption becomes avoidable emissions is the first step toward making better decisions.' },
      { title: 'The idea', text: 'Make carbon intelligence accessible through energy monitoring and actionable sustainability insights. Translate measurements into information a team could use, rather than another number on a dashboard.' },
      { title: 'The build', text: 'I led product vision and strategy, translated research into requirements, and coordinated development, research, and outreach. The early product direction combined IoT energy monitoring, ESP32 hardware, Python analytics, and dashboards, with machine learning and reinforcement learning explored as technical approaches.' },
      { title: 'The validation', text: 'Two letters of intent provided evidence of market interest. CarbonCTRL was selected under an MSME startup initiative and participated in IIT Madras FUNDR 1.0. These were opportunities for validation and pitching; the letters were not revenue, and participation was not funding.' },
      { title: 'The lessons', text: 'Building an early venture means connecting technical choices to a real customer problem. Research, a working product direction, outreach, and evidence of interest all have to reinforce each other. My role ran from 2025 to 2026.' },
    ],
  },
];

export const projects: Work[] = [
  {
    slug: 'pii-privacy-engine', title: 'PII Privacy Engine', category: 'Privacy Engineering / AI Security', year: 'Selected engineering',
    status: 'Development project', role: 'Project development', kind: 'security',
    headline: 'Privacy in AI-driven workflows.',
    summary: 'A privacy-focused system developed to identify and handle personally identifiable information (PII), with an emphasis on protecting sensitive data in AI-driven workflows.',
    stack: ['PII', 'Privacy engineering', 'AI security'],
    architecture: [],
    chapters: [
      { title: 'The problem', text: 'Personally identifiable information is sensitive context. Protecting that information matters when data is used in AI-driven workflows.' },
      { title: 'The project', text: 'Optiv’s PII Privacy Engine is a privacy-focused system developed to identify and handle personally identifiable information, with an emphasis on protecting sensitive data in AI-driven workflows.' },
      { title: 'Project scope', text: 'This case study describes the project’s privacy focus. Specific implementation details, technology choices, performance measurements, and Optiv deployment status have not been verified, so they are not presented as claims.' },
    ],
  },
  {
    slug: 'promptshield', title: 'PromptShield', category: 'AI security / Developer infrastructure', year: 'Selected engineering',
    status: 'Development project', role: 'Engineering & system implementation', kind: 'security',
    headline: 'A checkpoint before the prompt.', summary: 'A privacy-focused LLM gateway designed to inspect prompts before they reach AI systems.',
    stack: ['Python', 'Ollama', 'LLMs', 'Policy engine', 'SDK integration'],
    architecture: ['Application / SDK', 'Policy & sensitive-data scanning', 'Local LLM risk assessment', 'LLM boundary / monitoring'],
    chapters: [
      { title: 'The problem', text: 'Prompts can carry personal information, credentials, and other sensitive data across an AI system boundary. A privacy checkpoint needs to inspect that input before it is forwarded.' },
      { title: 'The build', text: 'The gateway brings together a policy engine, PII and secret scanning, regex and entropy heuristics, SDK integration, and a monitoring dashboard. A local LLM supports behavioral risk assessment.' },
      { title: 'Engineering approach', text: 'Pattern matching and entropy heuristics address different signals. Local model assessment adds context to that pipeline. These techniques support inspection and policy decisions; they do not establish a guarantee that every sensitive input will be detected.' },
      { title: 'Project status', text: 'A development project described from the supplied project brief. No public deployment, independent security audit, certification, or repository has been verified.' },
    ],
  },
  {
    slug: 'orvio', title: 'Orvio', category: 'Full-stack / Event technology', year: 'Selected engineering', status: 'Development project',
    role: 'Full-stack development', kind: 'events', headline: 'From an event idea to a registered seat.',
    summary: 'An event management application connecting creation, approvals, discovery, and registration with role-based administration.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'RLS'],
    architecture: ['Event discovery & registration', 'Authentication & roles', 'Approval workflows', 'PostgreSQL / row-level security'],
    chapters: [
      { title: 'The problem', text: 'Event management spans multiple roles and decisions. Creating an event, approving it, publishing it for discovery, and registering participants need a coherent workflow and clear permissions.' },
      { title: 'My contribution', text: 'I worked across database design, frontend implementation, permissions, and workflow logic. The application supports event creation, approval workflows, registration, discovery, authentication, and role-based administration.' },
      { title: 'Engineering approach', text: 'Next.js and React support the interface, while Supabase and PostgreSQL provide authentication and persistence. Row Level Security forms part of the permissions model. Authorization needs to follow the data and workflow, as well as the visible interface.' },
      { title: 'Project status', text: 'Presented as an engineering development project. Public deployment, usage metrics, and repository links have not been verified.' },
    ],
  },
  {
    slug: 'ai-interview-assistant', title: 'AI Interview Assistant', category: 'Applied AI / EdTech', year: 'Selected engineering', status: 'Development project',
    role: 'Application development', kind: 'interview', headline: 'Practice. Reflect. Try again.',
    summary: 'A coding interview preparation platform combining practice, code execution, AI feedback, resume support, and analytics.',
    stack: ['Next.js', 'FastAPI', 'Python', 'Supabase', 'Gemini API'],
    architecture: ['Practice & interview interface', 'FastAPI / code execution', 'Gemini-assisted feedback', 'Profiles & analytics'],
    chapters: [
      { title: 'The problem', text: 'Solving a coding problem is only part of interview preparation. Learners also need feedback, a view of their progress, and a way to connect practice with an interview experience.' },
      { title: 'The build', text: 'The project combines coding practice and execution with AI-generated feedback, resume support, analytics, and interview experiences. The technology context includes Next.js, Supabase, FastAPI, Python, the Gemini API, and deployment infrastructure.' },
      { title: 'Engineering considerations', text: 'Execution and model feedback are distinct responsibilities. A useful learning experience needs to make that distinction clear: whether code runs correctly and what a model suggests about it are different kinds of information.' },
      { title: 'Project status', text: 'A development project. No public code-execution service, security isolation guarantees, live demo, or adoption metrics are claimed.' },
    ],
  },
];

// Retain past case studies at their existing URLs without featuring them in the index.
export const archivedProjects: Work[] = [
  {
    slug: 'structural-health-monitoring', title: 'Structural Health Monitoring', category: 'IoT / Applied AI', year: 'Research direction', status: 'Proposed architecture',
    role: 'Architecture exploration', kind: 'structure', headline: 'Listen to a structure before it fails.',
    summary: 'A proposed monitoring architecture connecting physical sensing, edge analytics, and predictive maintenance.',
    stack: ['Vibration sensing', 'Acoustic emission', 'FFT', 'Edge analytics', 'Anomaly detection'],
    architecture: ['Vibration / acoustic / corrosion sensors', 'Edge signal processing / FFT', 'Anomaly detection', 'Remaining useful life estimation'],
    chapters: [
      { title: 'The problem', text: 'Changes in vibration, acoustic emission, and corrosion can provide useful signals about structural condition. Bringing those signals together is an engineering challenge spanning hardware, data, and interpretation.' },
      { title: 'The proposal', text: 'The proposed architecture integrates sensing, edge analytics, FFT-based signal processing, anomaly detection, and remaining useful life estimation. It is presented as an architecture exploration rather than an installed monitoring system.' },
      { title: 'Engineering considerations', text: 'Sensor quality, sampling, noise, and domain validation all affect the usefulness of a prediction. The architecture creates a direction for investigation; it does not establish verified predictive accuracy.' },
      { title: 'Project status', text: 'Proposed architecture. No granted patent, filed patent, deployed installation, safety certification, or experimental performance result is claimed.' },
    ],
  },
];

export const allProjects: Work[] = [...projects, ...archivedProjects];

export const experience = [
  { date: '2026 — Present', title: 'Co-Founder', org: 'ARC', type: 'Venture', text: 'Building an adaptive fitness and wellness platform with a team of four co-founders. Accepted for incubation under V-Nest at VIT Chennai.' },
  { date: '2026 · 2 months', title: 'AI Intern', org: 'GNX', type: 'Professional experience', text: 'Worked on RAG pipelines, agentic AI workflows, LLM orchestration, and AI-driven automation systems.' },
  { date: '2026 — Present', title: 'Board Member / Co-Secretary', org: 'HackClub VIT Chennai', type: 'Community leadership', text: 'Organizational strategy, event execution, sponsorship outreach, partnership coordination, and member development. Involved with the club since 2025.' },
  { date: '2025 — 2026', title: 'Founder & CEO', org: 'CarbonCTRL', type: 'Venture', text: 'Led product strategy and cross-functional development, research, and outreach for an early carbon intelligence product.' },
  { date: '2024 — Present', title: 'B.Tech · Computer Science & Engineering', org: 'VIT Chennai', type: 'Education', text: 'A 9.30 CGPA alongside engineering projects, venture building, and technical community responsibilities.' },
];

export const skills = [
  { title: 'Software development', items: ['Python', 'C++', 'Java', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Flutter', 'FastAPI'] },
  { title: 'AI & intelligent systems', items: ['Machine learning', 'LLM integration', 'RAG', 'Agentic workflows', 'Model-assisted applications'] },
  { title: 'Backend & infrastructure', items: ['Supabase', 'PostgreSQL', 'Authentication', 'Row Level Security', 'REST APIs', 'AWS', 'Deployment', 'Git / GitHub'] },
  { title: 'Security & systems', items: ['Data loss prevention', 'Privacy-oriented systems', 'Input validation', 'Sensitive-data detection', 'Applied cryptography'] },
  { title: 'Product & leadership', items: ['Product strategy', 'Venture building', 'Project leadership', 'Team coordination', 'Partnership development', 'Sponsorship outreach'] },
];

export const academics = [
  { n: '01', school: 'VIT Chennai', detail: 'B.Tech Computer Science & Engineering', date: '2024 — Present', score: '9.30', unit: 'CGPA' },
  { n: '02', school: 'Sharjah Indian School', detail: 'CBSE Class XII', date: '2023 — 2024', score: '96', unit: '%' },
  { n: '03', school: 'Sharjah Indian School', detail: 'CBSE Class X', date: '2020 — 2021', score: '95.75', unit: '%' },
];
