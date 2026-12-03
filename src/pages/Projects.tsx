import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Github } from '../components/BrandIcons'
import PageHeader from '../components/PageHeader'
import ProjectVisual from '../components/ProjectVisual'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import usePageMeta from '../hooks/usePageMeta'
import { featuredProjects, otherProjects, projects } from '../data/projects'

const statusStyles: Record<string, string> = {
  testing: 'border-[#c8ff3d]/35 text-[var(--accent)] bg-[var(--accent-soft)]',
  development: 'border-[#9b8cff]/30 text-[#c2b6ff] bg-[#9b8cff]/5',
  verified: 'border-[#c8ff3d]/35 text-[var(--accent)] bg-[var(--accent-soft)]',
  limited: 'border-[#d9a86c]/30 text-[#e7bd8b] bg-[#d9a86c]/5',
  shipped: 'border-[#c8ff3d]/35 text-[var(--accent)] bg-[var(--accent-soft)]',
}

export default function Projects() {
  usePageMeta(
    'Work — Deepak Yadav',
    'Selected systems and engineering case studies by Deepak Yadav: Zynkly, SwarmCity, FinVault, and other applied AI and software projects.',
  )

  return (
    <>
      <PageHeader
        index="01"
        label="Selected work"
        title={
          <>
            Systems, not <span className="text-[#7f8879]">showpieces.</span>
          </>
        }
        intro={
          <p>
            Three featured builds show range across consumer mobile, agentic AI, and distributed backend engineering.
            The rest of the index covers applied AI, NLP, enterprise workflow, and frontend projects.
          </p>
        }
        meta={[
          { label: 'Case studies', value: `${projects.length}` },
          { label: 'Source-verified', value: 'Zynkly · FinVault · Menu' },
          { label: 'In development', value: 'SwarmCity' },
          { label: 'Context-only', value: 'Marked clearly' },
        ]}
      />

      <section className="page-shell section-sm">
        <div className="mb-10 flex items-start gap-3 border border-[var(--line)] bg-[#0d0f0d] p-4">
          <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" aria-hidden="true" />
          <p className="font-mono text-[10px] leading-relaxed text-[var(--muted)]">
            <span className="text-[var(--paper)]">Reading the archive:</span> each case study distinguishes what was
            verified from source, what comes from project context, and what is still in progress. No invented metrics or
            fictional production claims.
          </p>
        </div>

        <div className="space-y-20 lg:space-y-28">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug}>
              <article className="group grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Link to={`/projects/${project.slug}`} className="block overflow-hidden border border-[var(--line)] cursor-target" data-cursor-label={project.name}>
                    <div className="transition-transform duration-700 group-hover:scale-[1.015]">
                      <ProjectVisual variant={project.visual} />
                    </div>
                  </Link>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--faint)]">
                      {String(index + 1).padStart(2, '0')} / Featured
                    </span>
                    <span
                      className={`border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] ${statusStyles[project.statusTone]}`}
                    >
                      {project.status}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-medium leading-[0.95] tracking-[-0.05em] text-[var(--paper)]">
                    {project.name}
                  </h2>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--accent)]">
                    {project.kicker}
                  </p>
                  <p className="body-copy mt-5 text-[0.98rem]">{project.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <Link to={`/projects/${project.slug}`} className="link-arrow cursor-target" data-cursor-label="Case Study">
                      Read case study <ArrowUpRight size={13} />
                    </Link>
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="cursor-target inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)] transition-colors hover:text-[var(--paper)]"
                        data-cursor-label="GitHub"
                      >
                        <Github size={14} /> Repository
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--line)]">
        <div className="page-shell section">
          <SectionHeading
            index="02"
            label="The index"
            title={
              <>
                More of the <span className="text-[#7f8879]">build log.</span>
              </>
            }
            description="Applied AI, NLP, enterprise workflow, and frontend work. Each entry states its source and maturity so the archive remains useful rather than inflated."
          />

          <div className="mt-10 border-t border-[var(--line)]">
            {otherProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.03}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="cursor-target group grid gap-4 border-b border-[var(--line)] py-7 transition-colors hover:bg-[#0e100e] md:grid-cols-[3rem_1.1fr_1.2fr_10rem] md:items-center md:gap-6 md:px-3"
                  data-cursor-label={project.name}
                >
                  <span className="index-number">{String(index + 4).padStart(2, '0')}</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[var(--paper)] transition-colors group-hover:text-[var(--accent)]">
                        {project.name}
                      </h3>
                      <span className="font-mono text-[8px] uppercase tracking-[0.08em] text-[var(--faint)]">
                        {project.category}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--accent)]/80">
                      {project.kicker}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">{project.summary}</p>
                  <div className="flex items-center justify-between gap-3 md:justify-end">
                    <span
                      className={`border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] ${statusStyles[project.statusTone]}`}
                    >
                      {project.status}
                    </span>
                    <ArrowUpRight size={15} className="text-[var(--faint)] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 border border-[var(--line)] p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
              Some projects do not have a public repository. In those cases the case study is a scoped project note, not
              a claim of source verification. A private code walkthrough can be arranged where the work permits it.
            </p>
            <Link to="/contact" className="link-arrow shrink-0">
              Ask about the work <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
