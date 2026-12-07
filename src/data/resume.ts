// Résumé content. Edit text here; the page renders from this object.
// Use **double asterisks** inside bullets to mark bold phrases.

export type ResumeEntry = {
  /** Bold accent-blue title (or institution / project name). */
  title: string
  /** Text after the "|" separator. Rendered normal weight. */
  detail?: string
  /** Bold black label shown before `detail` (e.g. "Tech:"). */
  detailLabel?: string
  /** Right-aligned date. */
  date?: string
  bullets?: string[]
}

export type ResumeCertification = {
  title: string
  issuer: string
  issuerUrl: string
  date: string
}

export type ResumeData = {
  name: string
  contact: { phone: string; email: string; location: string }
  links: { linkedin: { label: string; href: string }; github: { label: string; href: string } }
  summary: string
  skills: { label: string; text: string }[]
  projects: ResumeEntry[]
  experience: ResumeEntry[]
  achievements: string[]
  certifications: ResumeCertification[]
  education: ResumeEntry[]
}

export const resume: ResumeData = {
  name: 'Deepak Yadav',
  contact: {
    phone: '+918533069221',
    email: 'deepakyadav03917@gmail.com',
    location: 'Noida, Uttar Pradesh, India',
  },
  links: {
    linkedin: { label: 'linkedin.com/in/deepakyadav01', href: 'https://linkedin.com/in/deepakyadav01' },
    github: { label: 'github.com/deepakgitproject', href: 'https://github.com/deepakgitproject' },
  },
  summary:
    'Forward Deployed Engineer and B.Tech CSE graduate specializing in AI agent development, DevOps, and cloud engineering. Experienced in building multi-agent systems with LangChain and LangGraph, RAG pipelines, and microservices with .NET, Angular, Docker, and CI/CD, deployed on AWS. Strong foundation in problem-solving, Linux, and scalable system design.',
  skills: [
    { label: 'Languages', text: 'Python, C++, C#, HTML, CSS, SQL' },
    {
      label: 'AI Agents & GenAI',
      text: 'Agent Development, Multi-Agent Systems, LangChain, LangGraph, RAG, Prompt Engineering, NLP, Model Training',
    },
    {
      label: 'Cloud & DevOps',
      text: 'AWS, Docker, CI/CD Pipelines, Jenkins, Terraform, Ansible, Containerization, Linux',
    },
    {
      label: 'Backend & Frameworks',
      text: '.NET Core, ASP.NET Web API, Angular, FastAPI, Flask, Streamlit, RESTful APIs, Microservices, Clean Architecture, CQRS (MediatR), RabbitMQ',
    },
    { label: 'Databases & Tools', text: 'SQL Server, MySQL, Git, Postman, Tableau, Power BI, N8N' },
  ],
  projects: [
    {
      title: '1. Autonomous Smart City Simulation – Multi-Agent AI',
      detailLabel: 'Tech:',
      detail: 'Multi-Agent Systems, Real-Time 2D Simulation',
      date: 'Oct 2026',
      bullets: [
        'Built an animated **2D city** with schools, university, hospital, power plant and other infrastructure, plus **moving vehicles**.',
        'Implemented **4 cooperating agents**: **Traffic** (signals and routes), **Hospital Management** (beds, medicines, doctors), **Power Management** (power allocation and shortages), and **Coordination** (orchestrates the others and publishes city news).',
        'Built a control panel to **simulate disasters** (earthquake, storm, chemical blast), block roads, or cut power, and test how the agents respond together to protect the population.',
      ],
    },
    {
      title: '2. MediAssist AI – Doctor Appointment Chatbot',
      detailLabel: 'Tech:',
      detail: 'LangChain, LangGraph, RAG',
      date: 'Jun 2026',
      bullets: [
        'Built a **multi-agent** chatbot with **LangChain** and **LangGraph** that **books doctor appointments entirely through conversation**, with an embedded **RAG** pipeline.',
      ],
    },
    {
      title: '3. FinVault – AI-Powered Credit Card Management System',
      detailLabel: 'Tech:',
      detail: '.NET Core, Angular, Microservices, Docker',
      date: 'April 2026',
      bullets: [
        'Developed a full-stack platform (**.NET Core**, **Angular**) using **6 microservices**, **Clean Architecture**, and **MediatR-based CQRS**, where users can store multiple credit cards, **pay bills**, and earn **rewards**.',
        'Implemented **Ocelot API Gateway**, **RabbitMQ**, and **SQL Server** with database-per-service architecture for event-driven communication, and secured passwords and card numbers with **BCrypt** hashing.',
        'Integrated an AI assistant using **FastAPI**, **LangChain**, and **Groq API**, and containerized the system using **Docker**.',
      ],
    },
  ],
  experience: [
    {
      title: 'Forward Deployed Engineer Trainee',
      detail: 'Hitachi Digital Services',
      date: 'Jun 2026 – Present',
      bullets: [
        'Deploy and customize **AI agent solutions** in client environments, turning business requirements into working multi-agent workflows with **LangChain** and **LangGraph**.',
        'Build, containerize, and ship services using **Docker** and **CI/CD pipelines** on **cloud infrastructure**.',
        'Work with client stakeholders to gather requirements, integrate systems through APIs, and troubleshoot production issues.',
      ],
    },
    {
      title: 'Dristi Helping Hand',
      detail: 'Data Analyst Trainee',
      date: 'May 2023 – June 2023',
      bullets: [
        'Analyzed **5,000+ rows** of program data and managed monthly fund reports, making reporting **20%** more accurate.',
        'Built **10+ interactive Tableau dashboards** across health and education programs, driving **15%** more efficient project execution.',
      ],
    },
  ],
  achievements: [
    '**Solved 200+ DSA problems, strengthening problem-solving and logical thinking.**',
    'Ranked in **Top 10%** of students in the university (DENS recognition).',
    'Awarded **Most Valuable Volunteer** for contributions to a social welfare organization.',
  ],
  certifications: [
    { title: 'Prompt Engineering', issuer: 'INFOSYS', issuerUrl: 'https://www.infosys.com', date: 'May 2025' },
    { title: 'Cloud Computing', issuer: 'NPTEL', issuerUrl: 'https://nptel.ac.in', date: 'Sep 2024' },
    {
      title: 'IBM DevOps and Software Engineering',
      issuer: 'Coursera',
      issuerUrl: 'https://www.coursera.org',
      date: 'Oct 2024',
    },
  ],
  education: [
    {
      title: 'Lovely Professional University',
      detail: 'B.Tech, Computer Science and Engineering; CGPA: 7.83',
      date: 'Aug 2022 – 2026',
    },
    {
      title: 'Suditi Global Academy, Etawah',
      detail: 'Senior Secondary (Class XII) – 74%',
      date: 'Mar 2020 – May 2021',
    },
    {
      title: 'Suditi Global Academy, Etawah',
      detail: 'Matriculation (Class X) – 84%',
      date: 'Mar 2018 – May 2019',
    },
  ],
}
