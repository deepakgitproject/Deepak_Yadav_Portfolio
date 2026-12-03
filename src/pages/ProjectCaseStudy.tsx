import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import ArchitectureDiagram from '../components/ArchitectureDiagram'
import { Github } from '../components/BrandIcons'
import ProjectVisual from '../components/ProjectVisual'
import usePageMeta from '../hooks/usePageMeta'
import { projects } from '../data/projects'

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'approach', label: 'Approach' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'features', label: 'Capabilities' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'contribution', label: 'Contribution' },
  { id: 'verification', label: 'Status' },
]

const statusStyles: Record<string, string> = {
  testing: 'border-[#c8ff3d]/35 text-[var(--accent)] bg-[var(--accent-soft)]',
  development: 'border-[#9b8cff]/30 text-[#c2b6ff] bg-[#9b8cff]/5',
  verified: 'border-[#c8ff3d]/35 text-[var(--accent)] bg-[var(--accent-soft)]',
  limited: 'border-[#d9a86c]/30 text-[#e7bd8b] bg-[#d9a86c]/5',
  shipped: 'border-[#c8ff3d]/35 text-[var(--accent)] bg-[var(--accent-soft)]',
}

export default function ProjectCaseStudy() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  usePageMeta(
    project ? `${project.name} — Deepak Yadav` : 'Project not found',
    project?.summary,
  )

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug)
  const nextProject = projects[(currentIndex + 1) % projects.length]

  return (
    <article>
      <header className="page-shell case-hero">
        <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeft size={12} /> All work
          </Link>
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">
            Case study / {String(currentIndex + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="case-grid py-14 md:py-20">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="mono-label accent">{project.kicker}</span>
              <span className={`border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] ${statusStyles[project.statusTone]}`}>
                {project.status}
              </span>
            </div>
            <h1 className="case-title mt-5 text-[var(--paper)]">{project.name}</h1>
            <p className="body-lg mt-6 max-w-2xl text-[#cfd5c8]">{project.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-[var(--line)]">
            {[
              ['Role', project.role],
              ['Focus', project.focus.join(' · ')],
              ['Year', project.year],
              ['Category', project.category],
            ].map(([label, value]) => (
              <div key={label} className="border-b border-[var(--line)] p-4 last:border-b-0">
                <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--faint)]">{label}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-[#c6cdc0]">{value}</p>
              </div>
            ))}
            <div className="flex flex-wrap gap-3 p-4">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                >
                  <Github size={13} /> Repository
                </a>
              )}
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                >
                  <ArrowUpRight size={13} /> Live
                </a>
              )}
              {!project.links.github && !project.links.live && (
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--faint)]">Private / unreleased</span>
              )}
            </div>
          </div>
        </div>

        <div className="mb-10">
          <ProjectVisual variant={project.visual} />
          <p className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--faint)]">
            <span>Interface / system study — not a product screenshot</span>
            <span>{project.links.note ?? 'Source and status notes are included below.'}</span>
          </p>
        </div>
      </header>

      <div className="page-shell">
        <div className="case-body border-t border-[var(--line)] py-12">
          <aside className="case-aside no-print">
            <p className="mono-label mb-4">On this page</p>
            <nav className="space-y-2" aria-label="Case study sections">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                >
                  {section.label}
                </a>
              ))}
            </nav>
            <div className="mt-8 border-t border-[var(--line)] pt-4">
              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--faint)]">Next system</p>
              <Link
                to={`/projects/${nextProject.slug}`}
                className="mt-2 inline-flex items-center gap-2 font-display text-sm text-[var(--paper)] transition-colors hover:text-[var(--accent)]"
              >
                {nextProject.name} <ArrowUpRight size={12} />
              </Link>
            </div>
          </aside>

          <div>
            <section id="overview" className="scroll-mt-28 border-t border-[var(--line)] py-10 first:border-t-0 first:pt-0">
              <h2 className="mono-label accent">01 / Overview</h2>
              <div className="prose-editorial mt-5">
                {project.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section id="problem" className="case-section scroll-mt-28">
              <h2 className="mono-label accent">02 / Problem</h2>
              <div className="prose-editorial">
                {project.problem.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section id="approach" className="case-section scroll-mt-28">
              <h2 className="mono-label accent">03 / Approach</h2>
              <div className="prose-editorial">
                {project.approach.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section id="architecture" className="case-section scroll-mt-28">
              <h2 className="mono-label accent">04 / Architecture</h2>
              <div>
                <ArchitectureDiagram {...project.diagram} />
              </div>
            </section>

            <section id="features" className="case-section scroll-mt-28">
              <h2 className="mono-label accent">05 / Capabilities</h2>
              <div className="grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
                {project.features.map((feature) => (
                  <div key={feature.title} className="bg-[var(--bg)] p-4">
                    <h3 className="font-display text-sm font-medium text-[var(--paper)]">{feature.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]">{feature.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="decisions" className="case-section scroll-mt-28">
              <h2 className="mono-label accent">06 / Engineering decisions</h2>
              <div className="space-y-6">
                {project.decisions.map((decision, index) => (
                  <div key={decision.title} className="grid gap-3 sm:grid-cols-[2.5rem_1fr]">
                    <span className="font-mono text-[10px] text-[var(--faint)]">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="font-display text-base font-medium text-[var(--paper)]">{decision.title}</h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]">{decision.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="challenges" className="case-section scroll-mt-28">
              <h2 className="mono-label accent">07 / Challenges</h2>
              <div className="space-y-5">
                {project.challenges.map((challenge) => (
                  <div key={challenge.title} className="border-l border-[var(--line-strong)] pl-4">
                    <h3 className="font-display text-base font-medium text-[var(--paper)]">{challenge.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]">{challenge.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="contribution" className="case-section scroll-mt-28">
              <h2 className="mono-label accent">08 / Contribution</h2>
              <ul className="space-y-3">
                {project.contribution.map((item) => (
                  <li key={item} className="flex gap-3 text-[14px] leading-relaxed text-[#b6bdb0]">
                    <Check size={14} className="mt-1 shrink-0 text-[var(--accent)]" strokeWidth={2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="verification" className="scroll-mt-28 border-t border-[var(--line)] py-10">
              <div className="border border-[var(--accent-line)] bg-[var(--accent-soft)] p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-lg font-medium text-[var(--paper)]">{project.verification.title}</h2>
                  <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--accent)]">Status note</span>
                </div>
                <p className="mt-3 max-w-3xl text-[13px] leading-relaxed text-[#b6bdb0]">{project.verification.body}</p>
                {project.verification.items && (
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {project.verification.items.map((item) => (
                      <li key={item} className="flex gap-2 font-mono text-[9px] leading-relaxed text-[#9da694]">
                        <span className="mt-1 h-1 w-1 shrink-0 bg-[var(--accent)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {project.links.note && (
                <p className="mt-4 font-mono text-[9px] leading-relaxed text-[var(--faint)]">
                  <span className="text-[var(--muted)]">Link note:</span> {project.links.note}
                </p>
              )}
            </section>
          </div>
        </div>
      </div>

      <section className="border-t border-[var(--line)]">
        <div className="page-shell flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mono-label mb-2">Next system</p>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group inline-flex items-center gap-3 font-display text-[clamp(1.8rem,4vw,3rem)] font-medium tracking-[-0.04em] text-[var(--paper)] transition-colors hover:text-[var(--accent)]"
            >
              {nextProject.name}
              <ArrowUpRight size={26} className="text-[var(--faint)] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>
          <Link to="/projects" className="link-arrow">
            Back to all work <ArrowLeft size={13} />
          </Link>
        </div>
      </section>
    </article>
  )
}
