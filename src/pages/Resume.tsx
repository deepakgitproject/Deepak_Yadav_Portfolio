import { ArrowLeft, ArrowUpRight, Mail, MapPin, Printer } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Github, Linkedin } from '../components/BrandIcons'
import usePageMeta from '../hooks/usePageMeta'
import { certifications, profile } from '../data/site'

const summary =
  'Forward Deployed Engineer working where applied AI, backend engineering, and deployment meet. I build agentic and LLM-powered systems, design service boundaries, and stay close enough to the problem to ship a working product. Comfortable across Python, TypeScript, .NET, React, React Native, and cloud/container workflows.'

const roles = [
  {
    role: 'Forward Deployed Engineer',
    company: profile.currentCompany,
    context: 'GlobalLogic became part of Hitachi Digital One',
    period: 'Current role',
    bullets: [
      'Work at the intersection of applied AI and delivery: requirements, architecture, implementation, and customer-facing problem solving.',
      'Build with agentic AI, multi-agent systems, LLM applications, and retrieval-augmented generation using LangChain and LangSmith.',
      'Contribute across backend services, deployment workflows, documentation, and stakeholder communication.',
    ],
  },
  {
    role: 'Engineering training & development',
    company: 'GlobalLogic → Hitachi Digital One',
    context: 'Professional development track',
    period: 'Foundation',
    bullets: [
      'Structured development across machine learning, deep learning, NLP, generative AI, RAG, and forward-deployed engineering practice.',
      'Reinforced through hands-on builds rather than coursework alone.',
      'Practised documentation, developer experience, and deployment fundamentals in a team workflow.',
    ],
  },
  {
    role: 'Data Analyst Trainee',
    company: 'Dristi Helping Hand',
    context: 'Applied data engagement',
    period: 'May 2023 — Jun 2023',
    bullets: [
      'Analysed programme data and managed fund reports to support project evaluation.',
      'Built visual reports with Tableau and used R for data analysis.',
      'Collaborated with teams to keep reporting accurate and useful for decisions.',
    ],
  },
]

const selectedProjects = [
  {
    name: 'Zynkly',
    subtitle: 'On-demand home services · React Native / Expo / Supabase',
    body: 'Android application covering authentication, service discovery, cart and scheduling, booking history, Razorpay checkout, notifications, and realtime updates. Completed a Google Play closed-testing cycle; production approval is not claimed.',
  },
  {
    name: 'FinVault',
    subtitle: 'Financial platform · .NET 9 / Angular / RabbitMQ / SQL Server',
    body: 'Five domain services behind an Ocelot gateway, with CQRS handlers, FluentValidation, EF Core persistence, MassTransit events, Docker Compose, and a constrained FastAPI/Groq support assistant.',
  },
  {
    name: 'SwarmCity',
    subtitle: 'Multi-agent simulation · Google ADK / Gemini / FastAPI / React',
    body: 'Specialised agents coordinated through an orchestration layer, with persistent simulation records, a TypeScript dashboard, and Langfuse tracing. Advanced simulation behaviour is in development.',
  },
]

const resumeSkillGroups = [
  {
    title: 'AI & agents',
    skills:
      'Machine Learning · Deep Learning · NLP · LLMs · RAG · Prompt Engineering · LangChain · LangGraph · Google ADK · LangSmith / Langfuse',
  },
  {
    title: 'Backend & data',
    skills: 'Python · C# · .NET · FastAPI · REST APIs · RabbitMQ · PostgreSQL · SQL Server · SQLite',
  },
  {
    title: 'Frontend & mobile',
    skills: 'React · React Native · TypeScript · JavaScript · Angular · Expo · Vite · HTML / CSS',
  },
  {
    title: 'Cloud & tooling',
    skills:
      'GCP · AWS · Docker · Docker Compose · Kubernetes / GKE · Jenkins / CI-CD · Vercel · Git · Supabase',
  },
]

const selectedCertifications = certifications.filter((certification) =>
  [
    'AI Agents and Agentic AI Architecture in Python',
    'Supervised Machine Learning: Regression and Classification',
    'IBM DevOps and Software Engineering Professional Certificate',
    'Cloud Computing',
  ].includes(certification.title),
)

export default function Resume() {
  usePageMeta(
    'Résumé — Deepak Yadav',
    'Print-ready résumé for Deepak Yadav: Forward Deployed Engineer across applied AI, agentic systems, backend engineering, full-stack development, and cloud deployment.',
  )

  return (
    <>
      <div className="no-print page-shell pt-[calc(var(--header-h)+2rem)]">
        <div className="flex flex-col gap-5 border-b border-[var(--line)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
            >
              <ArrowLeft size={12} /> Back to portfolio
            </Link>
            <h1 className="mt-4 display-md text-[var(--paper)]">
              Résumé <span className="text-[#7f8879]">/ print view</span>
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
              A web-native résumé kept in sync with the portfolio. Use print to save a clean PDF; the layout switches to
              a single column and removes the site chrome.
            </p>
          </div>
          <button type="button" onClick={() => window.print()} className="btn btn-primary shrink-0">
            <Printer size={14} /> Print / save PDF
          </button>
        </div>
      </div>

      <div className="resume-print-wrap page-shell py-10">
        <article className="resume-sheet mx-auto max-w-5xl border border-[var(--line)] bg-[#0d0f0d] p-6 md:p-10 print:max-w-none print:border-0 print:p-0">
          <header className="border-b border-[var(--line-strong)] pb-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent)]">Curriculum vitae</p>
                <h2 className="mt-2 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-[var(--paper)]">
                  {profile.name}
                </h2>
                <p className="mt-2 font-display text-lg font-medium text-[#c6cdc0]">{profile.role}</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--muted)]">
                  {profile.specialty}
                </p>
              </div>
              <div className="space-y-1.5 text-[12px] text-[#b6bdb0] sm:text-right">
                <a href={`mailto:${profile.links.email}`} className="flex items-center gap-2 sm:justify-end">
                  <Mail size={12} className="text-[var(--accent)] print:hidden" /> {profile.links.email}
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-2 sm:justify-end"
                >
                  <Github size={12} className="text-[var(--accent)] print:hidden" /> github.com/deepakgitproject
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-2 sm:justify-end"
                >
                  <Linkedin size={12} className="text-[var(--accent)] print:hidden" /> linkedin.com/in/deepak-yadav-950aab202
                </a>
                <p className="flex items-center gap-2 sm:justify-end">
                  <MapPin size={12} className="text-[var(--accent)] print:hidden" /> {profile.location}
                </p>
              </div>
            </div>
          </header>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.65fr_1fr] print:grid-cols-1">
            <div>
              <section className="resume-block">
                <h3 className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent)]">Profile</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-[#b6bdb0]">{summary}</p>
              </section>

              <section className="resume-block mt-8">
                <h3 className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent)]">Experience</h3>
                <div className="mt-4 space-y-6">
                  {roles.map((role) => (
                    <div key={role.role} className="resume-entry border-t border-[var(--line)] pt-4 first:border-t-0 first:pt-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <div>
                          <h4 className="font-display text-base font-medium text-[var(--paper)]">{role.role}</h4>
                          <p className="text-[12px] text-[#9aa394]">
                            {role.company} <span className="text-[var(--faint)]">· {role.context}</span>
                          </p>
                        </div>
                        <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--faint)]">
                          {role.period}
                        </span>
                      </div>
                      <ul className="mt-3 space-y-1.5">
                        {role.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-2 text-[12px] leading-relaxed text-[var(--muted)]">
                            <span className="mt-[0.45rem] h-1 w-1 shrink-0 bg-[var(--accent)]" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="resume-block mt-8">
                <h3 className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  Selected projects
                </h3>
                <div className="mt-4 space-y-4">
                  {selectedProjects.map((project) => (
                    <div key={project.name} className="resume-entry border-t border-[var(--line)] pt-4 first:border-t-0 first:pt-0">
                      <h4 className="font-display text-base font-medium text-[var(--paper)]">{project.name}</h4>
                      <p className="font-mono text-[8px] uppercase tracking-[0.08em] text-[var(--faint)]">
                        {project.subtitle}
                      </p>
                      <p className="mt-2 text-[12px] leading-relaxed text-[var(--muted)]">{project.body}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.08em] text-[var(--faint)]">
                  Full case studies, architecture, and verification notes:{' '}
                  <Link to="/projects" className="text-[var(--accent)]">
                    /projects
                  </Link>
                </p>
              </section>
            </div>

            <aside className="space-y-8">
              <section className="resume-block">
                <h3 className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent)]">Education</h3>
                <div className="mt-3 border-t border-[var(--line)] pt-3">
                  <h4 className="font-display text-sm font-medium text-[var(--paper)]">{profile.education}</h4>
                  <p className="text-[12px] text-[#9aa394]">{profile.university}</p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--faint)]">
                    2021 — 2026 · Graduating May 2026
                  </p>
                </div>
              </section>

              <section className="resume-block">
                <h3 className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent)]">Skills</h3>
                <div className="mt-3 space-y-2.5">
                  {resumeSkillGroups.map((category) => (
                    <div key={category.title} className="resume-entry border-t border-[var(--line)] pt-2.5">
                      <p className="font-mono text-[8px] uppercase tracking-[0.08em] text-[var(--faint)]">
                        {category.title}
                      </p>
                      <p className="mt-1 text-[12px] leading-relaxed text-[#b6bdb0]">{category.skills}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="resume-block">
                <h3 className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  Selected credentials
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {selectedCertifications.map((certification) => (
                    <li key={certification.title} className="resume-entry border-t border-[var(--line)] pt-2.5">
                      <p className="text-[12px] leading-snug text-[#b6bdb0]">{certification.title}</p>
                      <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.06em] text-[var(--faint)]">
                        {certification.issuer} · {certification.date}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.08em] text-[var(--faint)]">
                  Full verified list:{' '}
                  <Link to="/certifications" className="text-[var(--accent)]">
                    /certifications
                  </Link>
                </p>
              </section>
            </aside>
          </div>

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-strong)] pt-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--faint)]">
              Deepak Yadav · Forward Deployed Engineer
            </p>
            <a
              href={`mailto:${profile.links.email}`}
              className="inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
            >
              {profile.links.email} <ArrowUpRight size={10} />
            </a>
          </footer>
        </article>

        <p className="no-print mx-auto mt-5 max-w-5xl font-mono text-[9px] leading-relaxed text-[var(--faint)]">
          Employment dates for the current Hitachi Digital One role are omitted pending official confirmation. Project
          statements reflect source-verified or clearly labelled context; no invented metrics are used.
        </p>
      </div>
    </>
  )
}
