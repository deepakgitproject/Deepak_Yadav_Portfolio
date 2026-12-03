import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Github, Linkedin } from '../components/BrandIcons'
import ProjectVisual from '../components/ProjectVisual'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import TechText from '../components/TechText'
import usePageMeta from '../hooks/usePageMeta'
import { featuredProjects } from '../data/projects'
import { aboutParagraphs, focusAreas, homeIntro, philosophy, profile } from '../data/site'

const capabilities = [
  {
    code: '01',
    title: 'Frame the problem',
    body: 'Translate an ambiguous requirement into a workflow, constraints, and a system boundary. Decide what should be deterministic and what should be intelligent.',
    tags: ['Discovery', 'Architecture', 'Trade-offs'],
  },
  {
    code: '02',
    title: 'Build the application',
    body: 'Backend services, APIs, data models, and frontend surfaces that make the system usable by an actual person — not just callable from a notebook.',
    tags: ['FastAPI', '.NET', 'React', 'PostgreSQL'],
  },
  {
    code: '03',
    title: 'Integrate the intelligence',
    body: 'Agents, tools, retrieval, memory, and model runtimes placed where they add value — with guardrails and observability around them.',
    tags: ['LangGraph', 'ADK', 'RAG', 'LLMs'],
  },
  {
    code: '04',
    title: 'Ship and observe',
    body: 'Containers, cloud services, pipelines, and the operational habits that turn a working build into something a team can run.',
    tags: ['Docker', 'GCP', 'AWS', 'CI/CD'],
  },
]

export default function Home() {
  usePageMeta(
    'Deepak Yadav — Forward Deployed Engineer',
    'Deepak Yadav is a Forward Deployed Engineer building intelligent AI systems and practical software solutions across agentic AI, backend engineering, full-stack development, cloud and DevOps.',
  )
  const reduceMotion = useReducedMotion()

  return (
    <>
      <section className="page-shell relative flex min-h-[calc(100svh-var(--header-h))] flex-col justify-between pb-8 pt-[calc(var(--header-h)+2.5rem)]">
        <div className="pointer-events-none absolute inset-y-0 right-[26%] hidden w-px bg-[var(--line)] lg:block" aria-hidden="true" />
        <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
          <span className="mono-label">Portfolio / 2026</span>
          <span className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)] sm:flex">
            <span className="status-dot status-pulse" />
            {profile.location}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">26.78° N / 79.02° E</span>
        </div>

        <div className="grid flex-1 items-center gap-14 py-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.55fr)] lg:gap-8 lg:py-20">
          <div>
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="eyebrow-row mb-6"
            >
              <span className="mono-label accent">Forward Deployed Engineer</span>
              <span className="mono-label hidden sm:inline">AI · Software · Cloud</span>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: '100%', height: '200px', position: 'relative' }}
            >
              <TechText
                text="Deepak Yadav"
                fontWeight={700}
                fontSize={120}
                reveal="letter"
                dashLength={4}
                dashGap={2}
                specks={15}
                intro="none"
                introDuration={2}
                clickKick
                guides={false}
                align="left"
                color="#ffffff"
                accentColor="#ffffff"
              />
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-8 max-w-2xl"
            >
              <p className="body-lg text-[#d5dacd]">{homeIntro.statement}</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#8b9288]">{homeIntro.supporting}</p>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link to="/projects" className="btn btn-primary cursor-target" data-cursor-label="View Work">
                View selected work <ArrowUpRight size={14} />
              </Link>
              <Link to="/resume" className="btn btn-ghost cursor-target" data-cursor-label="Résumé">
                Résumé
              </Link>
              <div className="ml-1 flex items-center gap-1">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="cursor-target flex h-12 w-12 items-center justify-center border border-transparent text-[#8b9288] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--accent)]"
                  aria-label="GitHub profile"
                  data-cursor-label="GitHub"
                >
                  <Github size={17} strokeWidth={1.5} />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="cursor-target flex h-12 w-12 items-center justify-center border border-transparent text-[#8b9288] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--accent)]"
                  aria-label="LinkedIn profile"
                  data-cursor-label="LinkedIn"
                >
                  <Linkedin size={17} strokeWidth={1.5} />
                </a>
              </div>
            </motion.div>
          </div>

          <motion.aside
            initial={reduceMotion ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -left-4 top-4 hidden h-24 w-px bg-[var(--accent)] lg:block" aria-hidden="true" />
            <div className="border border-[var(--line-strong)] bg-[#0d100c]/85 backdrop-blur">
              <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8b9288]">Operator manifest</span>
                <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--accent)]">
                  <span className="status-dot" /> live
                </span>
              </div>
              <div className="grid grid-cols-[88px_1fr] text-[11px]">
                {[
                  ['Role', profile.role],
                  ['Focus', 'Agentic AI · Backend · Cloud'],
                  ['Education', 'B.Tech CSE, LPU'],
                  ['Graduation', profile.graduation],
                  ['Base', 'Noida, Uttar Pradesh'],
                  ['Status', 'Building & learning'],
                ].map(([label, value]) => (
                  <div key={label} className="contents">
                    <div className="border-b border-[var(--line)] px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--faint)]">
                      {label}
                    </div>
                    <div className="border-b border-[var(--line)] px-3 py-2.5 text-[#c6cdc0]">{value}</div>
                  </div>
                ))}
              </div>
              <div className="bg-[#090b09] px-4 py-4 font-mono text-[10px] leading-relaxed">
                <p className="text-[var(--faint)]">$ whoami</p>
                <p className="mt-1 text-[#c6cdc0]">deepak.yadav</p>
                <p className="mt-2 text-[var(--faint)]">$ cat /current-focus</p>
                <p className="mt-1 text-[var(--accent)]">agentic systems · applied AI · delivery</p>
                <p className="mt-2 text-[var(--faint)]">$ status --next</p>
                <p className="mt-1 text-[#c6cdc0]">
                  open to conversations<span className="ml-1 inline-block h-3 w-1.5 animate-pulse bg-[var(--accent)] align-middle" />
                </p>
              </div>
            </div>
            <p className="mt-3 text-right font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--faint)]">
              Fig. 00 — Professional snapshot
            </p>
          </motion.aside>
        </div>

        <div className="flex flex-col gap-4 border-t border-[var(--line)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {focusAreas.slice(0, 4).map((area) => (
              <span key={area} className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#7a8375]">
                {area}
              </span>
            ))}
          </div>
          <a href="#selected-work" className="cursor-target group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#8b9288]" data-cursor-label="Scroll">
            Scroll to selected work
            <ArrowDown size={12} className="transition-transform group-hover:translate-y-1" />
          </a>
        </div>
      </section>

      <div className="overflow-hidden border-y border-[var(--line)] bg-[#0d0f0d] py-3">
        <div className="marquee" aria-label="Areas of focus">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {focusAreas.concat(['Systems thinking', 'Practical engineering']).map((area, index) => (
                <span key={`${copy}-${area}-${index}`} className="flex items-center">
                  <span className="px-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8b9288]">{area}</span>
                  <span className="h-1 w-1 bg-[var(--accent)]/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="selected-work" className="page-shell section scroll-mt-24">
        <SectionHeading
          index="01"
          label="Selected systems"
          title={
            <>
              Work that goes beyond <span className="text-[#7f8879]">the demo.</span>
            </>
          }
          description="Three systems chosen for range: a consumer mobile product, an agentic simulation, and a distributed financial platform. Each case study states what is verified and what is still in progress."
          action={
            <Link to="/projects" className="link-arrow cursor-target" data-cursor-label="All Projects">
              All projects <ArrowUpRight size={13} />
            </Link>
          }
        />

        <div className="mt-10">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.05}>
              <Link to={`/projects/${project.slug}`} className="project-row group cursor-target" data-cursor-label={project.name}>
                <span className="index-number">{String(index + 1).padStart(2, '0')}</span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-[clamp(1.7rem,3.2vw,2.8rem)] font-medium leading-none tracking-[-0.04em] text-[var(--paper)] transition-colors group-hover:text-[var(--accent)]">
                      {project.name}
                    </h3>
                    <span className="mt-1 inline-flex items-center gap-1 border border-[var(--line)] px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-[#8b9288]">
                      {project.category}
                    </span>
                  </div>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#8b9288]">{project.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="project-visual-cell overflow-hidden border border-[var(--line)] transition-transform duration-500 group-hover:scale-[1.015]">
                  <ProjectVisual variant={project.visual} />
                </div>
                <span className="flex h-9 w-9 items-center justify-center border border-[var(--line)] text-[#7f8879] transition-all group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--faint)]">
          Visuals are interface studies built for this portfolio, not product screenshots.
        </p>
      </section>

      <section className="border-y border-[var(--line)] bg-[#0c0e0c]">
        <div className="page-shell section">
          <SectionHeading
            index="02"
            label="Working method"
            title={
              <>
                From ambiguous problem to <span className="accent">running system.</span>
              </>
            }
            description="Forward-deployed work is a full-path discipline. The value is not a single layer of the stack; it is the ability to move across all of them without losing the problem."
          />
          <div className="mt-10 grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item, index) => (
              <Reveal key={item.code} delay={index * 0.05} className="group bg-[#0c0e0c] p-6 transition-colors hover:bg-[#101410] md:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">{item.code}</span>
                  <span className="h-1 w-1 bg-[var(--accent)] opacity-40 transition-opacity group-hover:opacity-100" />
                </div>
                <h3 className="mt-6 font-display text-xl font-medium tracking-[-0.02em] text-[var(--paper)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8b9288]">{item.body}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="font-mono text-[8px] uppercase tracking-[0.08em] text-[#6d7668]">
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell section">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="eyebrow-row mb-5">
              <span className="mono-label accent">03</span>
              <span className="mono-label">Perspective</span>
            </div>
            <h2 className="display-md text-[var(--paper)]">
              Engineering is a series of <span className="text-[#7f8879]">honest decisions.</span>
            </h2>
            <div className="prose-editorial mt-7">
              <p>{aboutParagraphs[0]}</p>
              <p>{aboutParagraphs[1]}</p>
            </div>
            <Link to="/about" className="link-arrow mt-8 inline-flex cursor-target" data-cursor-label="About">
              More about my path <ArrowUpRight size={13} />
            </Link>
          </Reveal>

          <div className="grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
            {philosophy.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="bg-[var(--bg)] p-6 md:p-7">
                <span className="index-number">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-5 font-display text-lg font-medium leading-snug tracking-[-0.02em] text-[var(--paper)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8b9288]">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--line)]">
        <div className="page-shell section-sm">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="mono-label mb-3">Currently</p>
              <p className="font-display text-[clamp(1.4rem,3vw,2.2rem)] leading-tight tracking-[-0.03em] text-[var(--paper)]">
                Forward Deployed Engineer at <span className="accent">Hitachi Digital One</span>
              </p>
              <p className="mt-2 text-sm text-[#8b9288]">
                GlobalLogic became part of Hitachi Digital One. Engineering focus: applied AI, delivery, and ownership.
              </p>
            </div>
            <Link to="/experience" className="link-arrow shrink-0 cursor-target" data-cursor-label="Experience">
              Experience & contributions <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
