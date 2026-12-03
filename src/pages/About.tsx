import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import usePageMeta from '../hooks/usePageMeta'
import { aboutParagraphs, interests, philosophy, principles, profile } from '../data/site'

const trajectory = [
  {
    step: '01',
    title: 'Data & analysis',
    detail: 'Started with data analysis, Tableau, and R — learning to ask what a dataset can actually support.',
  },
  {
    step: '02',
    title: 'Machine learning',
    detail: 'Moved into supervised learning, deep learning, and NLP: features, evaluation, and the discipline of a baseline.',
  },
  {
    step: '03',
    title: 'Generative AI',
    detail: 'Explored LLMs, prompt design, RAG, and the gap between a plausible answer and a grounded one.',
  },
  {
    step: '04',
    title: 'Agentic systems',
    detail: 'Built with LangChain, LangGraph, and Google ADK — tools, memory, supervisors, and multi-agent coordination.',
  },
  {
    step: '05',
    title: 'Forward deployed',
    detail: 'Now combining applied AI with backend, frontend, cloud, and delivery: the whole path from problem to deployment.',
  },
]

export default function About() {
  usePageMeta(
    'About — Deepak Yadav',
    'The background, engineering philosophy, and trajectory of Deepak Yadav — from data analysis and machine learning to agentic AI and forward-deployed engineering.',
  )

  return (
    <>
      <PageHeader
        index="02"
        label="About"
        title={
          <>
            Curious across the stack. <span className="text-[#7f8879]">Accountable for the outcome.</span>
          </>
        }
        intro={
          <p>
            I am a Forward Deployed Engineer with a computer science foundation and a practical bias. I like problems that
            require more than one layer of the stack — and I like leaving the system understandable for the next person.
          </p>
        }
        meta={[
          { label: 'Base', value: 'Etawah, Uttar Pradesh' },
          { label: 'Education', value: 'B.Tech CSE, LPU' },
          { label: 'Graduation', value: 'May 2026' },
          { label: 'Current', value: 'Forward Deployed Engineer' },
        ]}
        aside={
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)]">
              <MapPin size={13} /> India
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)]">
              <GraduationCap size={13} /> LPU
            </span>
          </div>
        }
      />

      <section className="page-shell section-sm">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="mono-label accent">The short version</p>
            <p className="mt-4 font-display text-[clamp(1.7rem,3.4vw,2.7rem)] leading-[1.08] tracking-[-0.035em] text-[var(--paper)]">
              I build with AI where it earns its place, and with conventional software everywhere else.
            </p>
            <div className="mt-8 border-t border-[var(--line)] pt-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">Working principles</p>
              <ul className="mt-3 space-y-2">
                {principles.map((principle) => (
                  <li key={principle} className="flex gap-2 text-sm text-[#b6bdb0]">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--accent)]" />
                    {principle}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="prose-editorial">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-5">
              <Link to="/experience" className="link-arrow cursor-target" data-cursor-label="Experience">
                Professional experience <ArrowUpRight size={13} />
              </Link>
              <Link to="/projects" className="link-arrow cursor-target" data-cursor-label="Projects">
                Selected systems <ArrowUpRight size={13} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[#0c0e0c]">
        <div className="page-shell section">
          <SectionHeading
            index="01"
            label="Trajectory"
            title={
              <>
                A path built by <span className="accent">shipping the next layer.</span>
              </>
            }
            description="The move from analysis to machine learning to generative and agentic systems was not a straight line in a syllabus. Each step came from building something and discovering the next constraint."
          />
          <div className="mt-12 grid gap-px border border-[var(--line)] bg-[var(--line)] lg:grid-cols-5">
            {trajectory.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.05} className="relative bg-[#0c0e0c] p-5 md:p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] tracking-[0.12em] text-[var(--accent)]">{item.step}</span>
                  {index < trajectory.length - 1 && (
                    <span className="hidden font-mono text-[10px] text-[var(--faint)] lg:block">→</span>
                  )}
                </div>
                <h3 className="mt-6 font-display text-lg font-medium leading-tight tracking-[-0.02em] text-[var(--paper)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[12px] leading-relaxed text-[var(--muted)]">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell section">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <div className="eyebrow-row mb-5">
              <span className="mono-label accent">02</span>
              <span className="mono-label">Philosophy</span>
            </div>
            <h2 className="display-md text-[var(--paper)]">
              The work should be <span className="text-[#7f8879]">legible.</span>
            </h2>
            <p className="body-copy mt-5 max-w-md text-sm">
              I care about code that reads clearly, architecture that explains itself, and documentation that survives
              the person who wrote it. That is not polish; it is how a system stays usable.
            </p>
          </div>
          <div className="grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
            {philosophy.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="bg-[var(--bg)] p-6 md:p-7">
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
        <div className="page-shell section">
          <SectionHeading
            index="03"
            label="Background"
            title={
              <>
                Education and <span className="text-[#7f8879]">early experience.</span>
              </>
            }
          />
          <div className="mt-10 grid gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
            <div className="bg-[var(--bg)] p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--accent)]">Education</span>
                <span className="font-mono text-[9px] text-[var(--faint)]">2021 — 2026</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.03em] text-[var(--paper)]">
                {profile.education}
              </h3>
              <p className="mt-1 text-sm text-[#8b9288]">{profile.university}</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                Coursework in data structures, algorithms, databases, operating systems, computer networks, and software
                engineering — applied through mobile, full-stack, ML, and agentic AI projects.
              </p>
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--faint)]">
                Graduating {profile.graduation}
              </p>
            </div>

            <div className="bg-[var(--bg)] p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--accent)]">Early experience</span>
                <span className="font-mono text-[9px] text-[var(--faint)]">May — Jun 2023</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.03em] text-[var(--paper)]">
                Data Analyst Trainee
              </h3>
              <p className="mt-1 text-sm text-[#8b9288]">Dristi Helping Hand</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                Analysed programme and fund data, built visual reports, and supported project evaluation using Tableau
                and R. The engagement established the habit of starting from evidence rather than assumptions.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {['Tableau', 'R', 'Data analysis', 'Reporting'].map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--line)]">
        <div className="page-shell section-sm">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mono-label mb-3">Outside the terminal</p>
              <p className="font-display text-[clamp(1.5rem,3vw,2.4rem)] leading-tight tracking-[-0.03em] text-[var(--paper)]">
                Swimming, table tennis, volleyball, travel — and whatever technology is next.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span key={interest} className="tag">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
            <Link to="/contact" className="link-arrow shrink-0 cursor-target" data-cursor-label="Contact">
              Get in touch <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
