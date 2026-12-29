// Shared identity for portfolio content, the business card, and its vCard export.
export const person = {
  name: 'Ivan George', email: 'georgeivan554@gmail.com',
  firstName: 'Ivan', lastName: 'George', title: 'Founder / Engineer / Builder',
  phone: '+917907129175', phoneDisplay: '+91 7907129175',
  github: 'https://github.com/Ivan-george710',
  linkedin: 'https://www.linkedin.com/in/ivan-george-90455028a/',
  resume: '/documents/Ivan_George_Engineering.pdf', operationsResume: '/documents/Ivan_George_Operations.pdf',
  statement: 'I build systems. I build ventures.',
  intro: 'Software, startups, and communities — built from the ground up.',
};

export const navigation = [
  { label: 'Home', href: '/' }, { label: 'Engineering', href: '/projects' },
  { label: 'Ventures & Leadership', href: '/leadership' }, { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const disciplines = [
  { n: '01', title: 'Identify the problem', text: 'At CarbonCTRL, customer discovery helped turn a broad question about carbon emissions into a narrower one: where is energy being used, and what can a team change?' },
  { n: '02', title: 'Engineer the solution', text: 'In Cadence, a detector finding carries its location into review and redaction. The reviewer needs enough context to correct a decision before it reaches an exported file.' },
  { n: '03', title: 'Lead execution', text: 'At ARC, four founders share responsibility for one application. I coordinate feature priorities and translate needs around training, nutrition and recovery into onboarding requirements.' },
  { n: '04', title: 'Measure and improve', text: 'MedRAG’s reranker looked better on historical questions. A harder evaluation exposed an admission failure and changed how I interpreted the original improvement.' },
];

export type Chapter = { title: string; text: string };
export type Work = {
  slug: string; title: string; category: string; year: string; status: string;
  role: string; summary: string; headline: string; stack: string[];
  chapters: Chapter[]; architecture: string[]; kind: 'arc' | 'carbon' | 'security' | 'events' | 'interview' | 'structure';
  website?: string; repository?: string; report?: string;
};

export const ventures: Work[] = [
  {
    slug: 'arc', title: 'ARC', category: 'Fitness technology / AI', year: '2026 — Present',
    status: 'In development · V-Nest incubation', role: 'Co-Founder', kind: 'arc', website: 'https://arc-website-sandy.vercel.app',
    headline: 'Built for the long run.',
    summary: 'A fitness application in development that brings training, nutrition and recovery into a shared daily plan.',
    stack: ['Flutter', 'Supabase', 'Personalization', 'AI-assisted experiences'],
    architecture: ['Personalized onboarding', 'Profile & preferences', 'Adaptive training / nutrition / recovery', 'Progress & feedback'],
    chapters: [
      { title: 'Problem', text: 'A training plan loses useful context when meals, recovery and progress live in separate tools. Someone deciding what to do today has to reconcile the advice themselves.' },
      { title: 'Investigation', text: 'We traced those decisions back to a shared set of inputs: goals, preferences and recent activity. Onboarding became an early product priority because each later feature depends on that context.' },
      { title: 'Product decisions', text: 'Across four co-founders, I coordinate feature priorities and turn user needs into requirements. A shared profile gives training, nutrition and recovery a common starting point.' },
      { title: 'Implementation', text: 'We are building the mobile experience in Flutter with Supabase authentication and structured profiles. The product screens show exercise planning, nutrition targets and recovery check-ins.' },
      { title: 'Results', text: 'V-Nest at VIT Chennai selected ARC for incubation. The application is in active development.' },
      { title: 'Lessons', text: 'The next useful test is whether the shared context makes a daily training decision easier. Adoption and long-term fitness outcomes remain open questions.' },
    ],
  },
  {
    slug: 'carbonctrl', title: 'CarbonCTRL', category: 'Climate technology / Carbon intelligence', year: '2025 — 2026',
    status: 'Early product & market validation', role: 'Founder & CEO', kind: 'carbon', headline: 'Make the invisible actionable.',
    summary: 'An early-stage carbon intelligence venture exploring how energy data can reveal avoidable emissions and lead to practical sustainability decisions.',
    stack: ['ESP32 / IoT', 'Python', 'Energy monitoring', 'Emission analytics', 'ML / RL exploration'],
    architecture: ['Energy consumption', 'ESP32 / monitoring', 'Emission analytics', 'Actionable dashboard'],
    chapters: [
      { title: 'Problem', text: 'An organization can see its total electricity use and still have little guidance on where to act. I wanted to connect energy measurements to decisions about avoidable emissions.' },
      { title: 'Investigation', text: 'I led customer discovery alongside energy-monitoring research. Outreach gave the development and research teams a practical question to work toward: what would make a reading actionable?' },
      { title: 'Product decisions', text: 'We designed the product around sensing, analysis and a dashboard. ESP32 hardware would capture energy use, while Python analytics would translate it into emission estimates for review.' },
      { title: 'Implementation', text: 'As founder and CEO, I translated research into product requirements and coordinated development, research and outreach. Machine learning and reinforcement learning remained exploratory approaches.' },
      { title: 'Results', text: 'CarbonCTRL secured two letters of intent as evidence of prospective customer interest. The venture was selected for an MSME startup initiative and participated in IIT Madras FUNDR 1.0.' },
      { title: 'Lessons', text: 'The letters helped validate interest in the product direction. Paid demand and measured emission reductions would require separate evidence.' },
    ],
  },
];

export const projects: Work[] = [
  {
    slug: 'medrag', title: 'MedRAG', category: 'Healthcare policy retrieval', year: '2026',
    status: 'Research prototype', role: 'System design & implementation', kind: 'security',
    repository: person.github + '/MedRAG', report: person.github + '/MedRAG/blob/HEAD/OPTIMIZATION_REPORT.md',
    headline: "An answer needs evidence.", summary: "A hospital policy assistant built around a question of trust. Which documents should enter the index, and when is there enough evidence to answer?",
    stack: ["Python", "ChromaDB", "BM25", "Cross-encoder"],
    architecture: ["Quarantine & fingerprint", "Review & approve", "Retrieve approved passages", "Validate citations"],
    chapters: [
      { title: "Problem", text: "An assistant can quote an outdated or unapproved policy with confidence. I built MedRAG around fictional hospital policies so I could examine where that confidence breaks down." },
      { title: "Investigation", text: "I compared embedding search with BM25 keyword retrieval, rank fusion and cross-encoder reranking. I measured whether the correct section appeared in the first three results, including cases where several sections were needed." },
      { title: "Engineering decisions", text: "Dense retrieval stays on by default. Combining dense and lexical results, then scoring query–passage pairs, helped historical queries but added latency. On the harder challenge set all four approaches reached the same 78.6% Hit@3." },
      { title: "Implementation", text: "Incoming documents enter quarantine with a SHA-256 fingerprint. A reviewer approves material for indexing. Injection screening and privacy inspection gate requests, and citation checks tie answers back to admitted passages." },
      { title: "Results", text: "Historical Hit@3 rose from 92.9% with dense retrieval to 97.6% with experimental hybrid retrieval and reranking. On the historical privacy regression set, exact-span F1 rose from 0.909 to 0.929. The final release report records 79 passing automated tests." },
      { title: "Lessons", text: "A screening false positive kept a legitimate policy out of the index. Retrieval tuning could never recover that passage. This prototype evaluates administrative questions on fictional material. Clinical use remains unvalidated." },
    ],
  },
  {
    slug: 'cadence-pii-guard', title: 'Cadence PII Guard', category: 'Document privacy engineering', year: '2026',
    status: 'Local review workflow', role: 'System design & implementation', kind: 'security',
    repository: person.github + '/cadence-pii-guard', report: person.github + '/cadence-pii-guard/blob/HEAD/DEVELOPMENT_REPORT.md',
    headline: "Review the document. Verify the export.", summary: "A review workbench for sensitive text and faces in PDF, Word and PowerPoint files. Each decision follows the finding into the exported artifact.",
    stack: ["FastAPI", "Presidio", "OCR", "React"],
    architecture: ["Classify & extract", "Detect & validate", "Reviewer correction", "Export & verify"],
    chapters: [
      { title: "Problem", text: "Personal data can survive in a scanned page, an embedded image or an Office document even when the visible text looks clean." },
      { title: "Investigation", text: "Native text and OCR return different evidence. I needed to retain the location of each finding so a reviewer could distinguish an actual identifier from an innocent number." },
      { title: "Engineering decisions", text: "Language-based detection proposes candidates. Deterministic checks narrow the list. Uncertain detections stay available for human review with their surrounding context." },
      { title: "Implementation", text: "The pipeline classifies each document and routes native or OCR extraction into mapped findings. Reviewers correct decisions without rerunning detection. Redaction writes a new artifact, then verification inspects the serialized output and records the decisions in an audit trail." },
      { title: "Results", text: "The cadence-pii-guard presentation acceptance report of 28 November 2026 records 302 passing Python regression tests and 42 passing React tests. The earlier Windows stabilization run recorded 302 and 40 respectively." },
      { title: "Lessons", text: "A review decision and proof of removal are different pieces of evidence. An export can be downloaded with warnings while downstream AI submission stays blocked when coverage is unverified." },
    ],
  },

  {
    slug: 'promptshield', title: 'PromptShield', category: 'AI security / Developer infrastructure', year: 'Selected engineering',
    status: 'Development project', role: 'Engineering & system implementation', kind: 'security',
    headline: 'A checkpoint before the prompt.', summary: 'A privacy-focused LLM gateway designed to inspect prompts before they reach AI systems.',
    stack: ['Python', 'Ollama', 'LLMs', 'Policy engine', 'SDK integration'],
    architecture: ['Application / SDK', 'Policy & sensitive-data scanning', 'Local LLM risk assessment', 'LLM boundary / monitoring'],
    chapters: [
      { title: 'Problem', text: 'A developer can paste credentials or personal information into an otherwise ordinary prompt. Once an external model receives it, the disclosure has already happened.' },
      { title: 'Investigation', text: 'Explicit identifiers and opaque secrets look different. A pattern can recognize a familiar format while a high-entropy string may need context.' },
      { title: 'Engineering decisions', text: 'Inspect at the application boundary. Local assessment keeps the inspection step on the same side of the boundary as the original prompt.' },
      { title: 'Implementation', text: 'The SDK feeds prompts through regex and entropy checks, a local Ollama model and policy enforcement before any external model call.' },
      { title: 'Results', text: 'The implemented gateway gives applications a pre-prompt data loss prevention checkpoint. Detection accuracy and latency remain unbenchmarked in the supplied evidence.' },
      { title: 'Lessons', text: 'A suspicious string is a signal. Policy has to decide what happens next, and that decision needs to be visible to the developer.' },
    ],
  },
  {
    slug: 'orvio', repository: person.github + '/Orvio', title: 'Orvio', category: 'Full-stack / Event technology', year: 'Selected engineering', status: 'Development project',
    role: 'Full-stack development', kind: 'events', headline: 'From an event idea to a registered seat.',
    summary: 'An event management application connecting creation, approvals, discovery, and registration with role-based administration.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'RLS'],
    architecture: ['Event discovery & registration', 'Authentication & roles', 'Approval workflows', 'PostgreSQL / row-level security'],
    chapters: [
      { title: 'The problem', text: 'Event management spans multiple roles and decisions. Creating an event, approving it, publishing it for discovery, and registering participants need a coherent workflow and clear permissions.' },
      { title: 'My contribution', text: 'I worked across database design, frontend implementation, permissions, and workflow logic. The application supports event creation, approval workflows, registration, discovery, authentication, and role-based administration.' },
      { title: 'Engineering approach', text: 'Next.js and React support the interface, while Supabase and PostgreSQL provide authentication and persistence. Row Level Security forms part of the permissions model. Authorization needs to follow the data and workflow, as well as the visible interface.' },
      { title: 'Project status', text: 'The repository documents the workflow and permissions. Adoption and event attendance remain unmeasured.' },
    ],
  },
  {
    slug: 'ai-interview-assistant', repository: person.github + '/AI-Interview-Assistant', title: 'AI Interview Assistant', category: 'Applied AI / EdTech', year: 'Selected engineering', status: 'Development project',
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
    slug: 'pii-privacy-engine', title: 'PII Privacy Engine', category: 'Privacy Engineering / AI Security', year: 'Selected engineering',
    status: 'Development project', role: 'Project development', kind: 'security',
    headline: 'Privacy in AI-driven workflows.',
    summary: 'A privacy-focused system developed to identify and handle personally identifiable information (PII), with an emphasis on protecting sensitive data in AI-driven workflows.',
    stack: ['PII', 'Privacy engineering', 'AI security'],
    architecture: [],
    chapters: [
      { title: 'The problem', text: 'Personally identifiable information is sensitive context. Protecting that information matters when data is used in AI-driven workflows.' },
      { title: 'The project', text: 'Optiv’s PII Privacy Engine is a privacy-focused system developed to identify and handle personally identifiable information, with an emphasis on protecting sensitive data in AI-driven workflows.' },
      { title: 'Project scope', text: 'This case study describes the project’s privacy focus. Implementation details and deployment status remain unverified.' },
    ],
  },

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
  { date: '2026 · 2 months', title: 'AI Intern', org: 'GNX', type: 'Professional experience', text: 'Worked with retrieval-augmented generation, agentic workflows and LLM orchestration for automation. MedRAG explores a related question in my own work: how to verify what reaches the model.' },
  { date: '2026 — Present', title: 'Board Member', org: 'HackClub VIT Chennai', type: 'Community leadership', text: 'Organizational strategy, event execution, sponsorship outreach, partnership coordination, and member development. Involved with the club since 2025.' },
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
