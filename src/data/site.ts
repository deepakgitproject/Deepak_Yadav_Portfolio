export const profile = {
  name: 'Deepak Yadav',
  shortName: 'Deepak',
  role: 'Forward Deployed Engineer',
  specialty: 'AI Engineer · Agentic AI · Software Engineering · Cloud & DevOps',
  location: 'Etawah, Uttar Pradesh, India',
  education: 'B.Tech, Computer Science and Engineering',
  university: 'Lovely Professional University (LPU)',
  graduation: 'May 2026',
  currentCompany: 'Hitachi Digital One',
  formerCompany: 'GlobalLogic',
  links: {
    github: 'https://github.com/deepakgitproject',
    linkedin: 'https://www.linkedin.com/in/deepak-yadav-950aab202/',
    email: 'deepakyadav03917@gmail.com',
  },
  availability: 'Open to conversations about AI systems, platform engineering, and forward-deployed work.',
}

export const focusAreas = [
  'Agentic AI',
  'Generative AI',
  'Backend Engineering',
  'Full-Stack Development',
  'Cloud & DevOps',
  'Forward Deployed Engineering',
]

export const homeIntro = {
  headline: 'I build intelligent systems that survive contact with the real world.',
  statement:
    'Forward Deployed Engineer working where AI, backend engineering, and deployment meet. I turn ambiguous business problems into working software — designing the architecture, integrating the intelligence, and staying close enough to the problem to ship it.',
  supporting:
    'My work spans agentic AI, LLM applications, backend services, full-stack products, and cloud infrastructure. The common thread is practical engineering: understand the problem, choose the right architecture, build the solution, make it usable.',
}

export const aboutParagraphs = [
  'I am a Forward Deployed Engineer with a computer science foundation and a deliberate path through software engineering and artificial intelligence. My technical journey started with traditional machine learning and deep learning, moved through NLP and generative AI, and now sits at the intersection of agentic systems, application engineering, and deployment.',
  'I am less interested in demos that only generate text and more interested in systems that do something useful: agents that call tools, services that coordinate, applications that persist state, and workflows that reach a real user. That curiosity is why I keep moving across the stack — backend services, frontend applications, APIs, databases, messaging, cloud infrastructure, and release workflows.',
  'My approach is practical. I try to understand the business problem before choosing a framework, prefer a clear architecture over a fashionable one, and treat deployment as part of the engineering — not an afterthought. I am early in my professional journey, and I am direct about what I have built, what I have tested, and what I am still learning.',
]

export const philosophy = [
  {
    title: 'Understand before building',
    body: 'A framework is not an architecture. Start with the constraint, the user, and the workflow; let the technology follow.',
  },
  {
    title: 'Own the whole path',
    body: 'From an API contract to a container image and a release checklist, the work is not finished when the code compiles.',
  },
  {
    title: 'Make intelligence usable',
    body: 'A model becomes product value only when it is grounded, observable, integrated, and safe enough for its context.',
  },
  {
    title: 'Stay honest about maturity',
    body: 'Prototype, internal build, closed test, and production are different states. I label them clearly.',
  },
]

export const experience = [
  {
    role: 'Forward Deployed Engineer',
    company: 'Hitachi Digital One',
    context: 'GlobalLogic became part of Hitachi Digital One',
    period: 'Current role',
    summary:
      'Working at the intersection of applied AI and delivery: understanding requirements, building with modern AI and software tooling, and learning how solutions move from an engineering environment into a customer-facing deployment.',
    focus: [
      'Agentic AI and multi-agent systems',
      'Generative AI, LLM applications, and RAG',
      'LangChain and LangSmith',
      'Backend services and deployment workflows',
      'Stakeholder communication and engineering ownership',
      'Cloud and DevOps fundamentals',
    ],
  },
  {
    role: 'Engineering training & development',
    company: 'GlobalLogic → Hitachi Digital One',
    context: 'Professional development track',
    period: 'Foundation',
    summary:
      'Structured development across machine learning, deep learning, NLP, generative AI, retrieval-augmented generation, and FDE practices — reinforced through hands-on builds rather than coursework alone.',
    focus: [
      'Machine learning and deep learning',
      'Natural language processing',
      'Retrieval-augmented generation',
      'FDE practices and deployment workflows',
      'Documentation and developer experience',
    ],
  },
  {
    role: 'Data Analyst Trainee',
    company: 'Dristi Helping Hand',
    context: 'Early data experience',
    period: "May 2023 — June 2023",
    summary:
      'Short applied data engagement: analysed programme data and fund reports, built visual reports, and supported evaluation of project implementation.',
    focus: ['Tableau', 'R programming', 'Data analysis', 'Reporting'],
  },
  {
    role: 'B.Tech, Computer Science and Engineering',
    company: 'Lovely Professional University',
    context: 'Graduating May 2026',
    period: '2021 — 2026',
    summary:
      'Computer science fundamentals applied through product-oriented projects across mobile, full-stack, machine learning, and agentic AI.',
    focus: ['Data structures and algorithms', 'Software engineering', 'Databases and systems', 'Applied AI projects'],
  },
]

export const contributions = [
  {
    label: 'Documentation',
    value: '9 / 9',
    detail: 'Completed documentation milestone',
  },
  {
    label: 'Collaboration',
    value: 'GitLab',
    detail: 'Merge request and review workflow',
  },
  {
    label: 'Developer experience',
    value: 'Security guide',
    detail: 'Security guide merge request',
  },
]

export type Skill = { name: string; depth: 'hands-on' | 'working' | 'exposure' }

export type SkillCategory = {
  title: string
  code: string
  summary: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'AI & Machine Learning',
    code: 'AI/ML',
    summary: 'From classical models to grounded, tool-using LLM systems.',
    skills: [
      { name: 'Machine Learning', depth: 'hands-on' },
      { name: 'Deep Learning', depth: 'working' },
      { name: 'NLP', depth: 'hands-on' },
      { name: 'LLMs', depth: 'hands-on' },
      { name: 'RAG', depth: 'hands-on' },
      { name: 'Prompt Engineering', depth: 'working' },
    ],
  },
  {
    title: 'Agentic AI',
    code: 'AGENT',
    summary: 'Orchestration, tools, memory, and observable multi-agent workflows.',
    skills: [
      { name: 'LangChain', depth: 'hands-on' },
      { name: 'LangGraph', depth: 'working' },
      { name: 'Google ADK', depth: 'working' },
      { name: 'AI Agents', depth: 'hands-on' },
      { name: 'Multi-Agent Systems', depth: 'working' },
      { name: 'LangSmith / Langfuse', depth: 'working' },
    ],
  },
  {
    title: 'Backend',
    code: 'BACKEND',
    summary: 'APIs, service boundaries, persistence, and asynchronous messaging.',
    skills: [
      { name: 'Python', depth: 'hands-on' },
      { name: 'C#', depth: 'working' },
      { name: '.NET', depth: 'working' },
      { name: 'FastAPI', depth: 'hands-on' },
      { name: 'REST APIs', depth: 'hands-on' },
      { name: 'RabbitMQ', depth: 'working' },
      { name: 'PostgreSQL', depth: 'working' },
      { name: 'SQL Server', depth: 'working' },
      { name: 'SQLite', depth: 'hands-on' },
    ],
  },
  {
    title: 'Frontend & Mobile',
    code: 'CLIENT',
    summary: 'Interfaces that make complex systems legible and usable.',
    skills: [
      { name: 'React', depth: 'hands-on' },
      { name: 'React Native', depth: 'hands-on' },
      { name: 'TypeScript', depth: 'hands-on' },
      { name: 'JavaScript', depth: 'hands-on' },
      { name: 'Angular', depth: 'working' },
      { name: 'Expo / Expo Router', depth: 'hands-on' },
      { name: 'Vite', depth: 'hands-on' },
      { name: 'HTML / CSS', depth: 'hands-on' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    code: 'PLATFORM',
    summary: 'Build, containerize, deploy, and reason about the runtime.',
    skills: [
      { name: 'Google Cloud Platform', depth: 'working' },
      { name: 'AWS', depth: 'exposure' },
      { name: 'Docker', depth: 'working' },
      { name: 'Docker Compose', depth: 'working' },
      { name: 'Kubernetes / GKE', depth: 'exposure' },
      { name: 'Jenkins / CI-CD', depth: 'exposure' },
      { name: 'Vercel', depth: 'hands-on' },
    ],
  },
  {
    title: 'Data & Tooling',
    code: 'TOOLING',
    summary: 'The working environment around the system.',
    skills: [
      { name: 'Git / GitHub / GitLab', depth: 'hands-on' },
      { name: 'Supabase', depth: 'hands-on' },
      { name: 'VS Code', depth: 'hands-on' },
      { name: 'Claude Code', depth: 'working' },
      { name: 'Antigravity', depth: 'working' },
      { name: 'Ollama / Groq', depth: 'hands-on' },
    ],
  },
]

export const engineering = {
  intro:
    'Deployment is where architectural decisions become visible. I have built and tested cloud workflows in Google Cloud, deployed containerized applications on AWS, and experimented with local and hosted model runtimes.',
  groups: [
    {
      title: 'Google Cloud',
      code: 'GCP',
      items: [
        'Compute Engine',
        'Virtual machines',
        'Apache web server deployment',
        'Networking',
        'Load balancing',
        'Managed Instance Groups',
        'Google Kubernetes Engine',
        'Artifact Registry',
        'Cloud Build',
      ],
      note: 'Hands-on lab and deployment workflows.',
    },
    {
      title: 'AWS & delivery',
      code: 'AWS',
      items: [
        'Automated web deployment',
        'Docker-based development',
        'CI/CD fundamentals',
        'Jenkins exposure',
        'Containerized application delivery',
      ],
      note: 'Deployment exposure and supporting workflows.',
    },
    {
      title: 'Local AI',
      code: 'LOCAL',
      items: [
        'Ollama',
        'Llama models',
        'Qwen models',
        'Groq API',
        'Local vs. cloud inference',
        'Model integration',
      ],
      note: 'Experimentation with local and hosted runtimes.',
    },
  ],
  pipeline: [
    { step: 'Source', detail: 'Git · feature branch · review' },
    { step: 'Build', detail: 'Install · typecheck · bundle' },
    { step: 'Package', detail: 'Docker image · artifact' },
    { step: 'Ship', detail: 'Registry · deploy · verify' },
    { step: 'Observe', detail: 'Logs · latency · cost' },
  ],
}

export type Certification = {
  title: string
  issuer: string
  date: string
  category: 'AI & Agents' | 'Machine Learning' | 'Cloud & DevOps' | 'Data' | 'Frontend'
  note: string
  verify?: string
}

export const certifications: Certification[] = [
  {
    title: 'AI Agents and Agentic AI Architecture in Python',
    issuer: 'Vanderbilt University · Coursera',
    date: 'Sep 2025',
    category: 'AI & Agents',
    note: 'Agent architecture, tool use, and multi-agent patterns.',
    verify: 'https://coursera.org/verify/W3DA960SCTIE',
  },
  {
    title: 'AI Agents and Agentic AI with Python & Generative AI',
    issuer: 'Vanderbilt University · Coursera',
    date: 'Sep 2025',
    category: 'AI & Agents',
    note: 'Applied generative AI and agent implementation in Python.',
    verify: 'https://coursera.org/verify/IZ3OC4Y7RNND',
  },
  {
    title: 'Trustworthy Generative AI',
    issuer: 'Vanderbilt University · Coursera',
    date: 'Sep 2025',
    category: 'AI & Agents',
    note: 'Evaluation, guardrails, and responsible generative AI practice.',
    verify: 'https://coursera.org/verify/PMO7OVWB2EFM',
  },
  {
    title: 'Applied Generative AI Certification',
    issuer: 'Infosys Springboard',
    date: 'May 2025',
    category: 'AI & Agents',
    note: 'Applied generative AI concepts and implementation.',
  },
  {
    title: 'Prompt Engineering',
    issuer: 'Infosys Springboard',
    date: 'May 2025',
    category: 'AI & Agents',
    note: 'Prompt design for language-model workflows.',
  },
  {
    title: 'Introduction to Natural Language Processing',
    issuer: 'Infosys Springboard',
    date: 'May 2025',
    category: 'Machine Learning',
    note: 'NLP fundamentals and text-processing concepts.',
  },
  {
    title: 'Generative Models for Developers',
    issuer: 'Infosys Springboard',
    date: 'May 2025',
    category: 'AI & Agents',
    note: 'Developer-oriented generative model foundations.',
  },
  {
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI · Stanford · Coursera',
    date: 'Oct 2024',
    category: 'Machine Learning',
    note: 'Supervised learning foundations taught by Andrew Ng.',
    verify: 'https://coursera.org/verify/QIFV0B786OBJ',
  },
  {
    title: 'IBM DevOps and Software Engineering Professional Certificate',
    issuer: 'IBM · Coursera',
    date: 'Oct 2024',
    category: 'Cloud & DevOps',
    note: '15-course professional certificate: DevOps, cloud, containers, CI/CD, microservices, and a capstone.',
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    date: 'Jul — Oct 2024',
    category: 'Cloud & DevOps',
    note: '12-week cloud computing course.',
  },
  {
    title: 'Understanding Cloud Fundamentals',
    issuer: 'LinkedIn Learning',
    date: 'Feb 2023',
    category: 'Cloud & DevOps',
    note: 'Cloud, networking, and AWS fundamentals.',
  },
  {
    title: 'Data Analysis with Tableau',
    issuer: 'Tableau Learning Partner · Coursera',
    date: 'Oct 2024',
    category: 'Data',
    note: 'Analysis and visualisation with Tableau.',
  },
  {
    title: 'ChatGPT Advanced Data Analysis',
    issuer: 'Vanderbilt University · Coursera',
    date: 'Apr 2024',
    category: 'Data',
    note: 'LLM-assisted data analysis workflows.',
  },
  {
    title: 'Front End Web Development',
    issuer: 'Gokboru Tech',
    date: '2025',
    category: 'Frontend',
    note: '7-week front-end web development training.',
  },
]

export const interests = ['Swimming', 'Table tennis', 'Volleyball', 'Travelling', 'Emerging technology']

export const principles = [
  'Clarity over cleverness',
  'Ship the useful slice',
  'Document the boundary',
  'Measure before optimizing',
  'Leave the system legible',
]
