import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import usePageMeta from '../hooks/usePageMeta'
import { skillCategories, type Skill } from '../data/site'

const depthMeta = {
  'hands-on': {
    label: 'Hands-on',
    description: 'Used to build and ship project work.',
    dot: 'bg-[var(--accent)]',
    text: 'text-[var(--accent)]',
  },
  working: {
    label: 'Working',
    description: 'Used in a project or structured build with some support.',
    dot: 'bg-[#9b8cff]',
    text: 'text-[#c2b6ff]',
  },
  exposure: {
    label: 'Exposure',
    description: 'Training, labs, or guided deployment experience.',
    dot: 'bg-[#6f7869]',
    text: 'text-[var(--muted)]',
  },
} as const

const allSkills = skillCategories.flatMap((category) => category.skills.map((skill) => ({ ...skill, category: category.title })))

function groupSkills(depth: Skill['depth']) {
  return allSkills.filter((skill) => skill.depth === depth)
}

export default function Skills() {
  usePageMeta(
    'Skills — Deepak Yadav',
    'Categorised technical skills of Deepak Yadav across AI and machine learning, agentic AI, backend, frontend, cloud, DevOps, and tooling — with honest depth labels.',
  )

  const groups: Skill['depth'][] = ['hands-on', 'working', 'exposure']

  return (
    <>
      <PageHeader
        index="04"
        label="Capabilities"
        title={
          <>
            A toolkit, not a <span className="text-[#7f8879]">logo wall.</span>
          </>
        }
        intro={
          <p>
            Technology choices follow the problem. The categories below reflect what I have built with, what I have worked
            with, and what I have studied or deployed in a guided context — not a claim of equal expertise everywhere.
          </p>
        }
        meta={[
          { label: 'Primary', value: 'Python · TypeScript · C#' },
          { label: 'AI', value: 'LangChain · LangGraph · ADK' },
          { label: 'Backend', value: 'FastAPI · .NET · REST' },
          { label: 'Cloud', value: 'GCP · AWS · Docker' },
        ]}
      />

      <section className="page-shell section-sm">
        <div className="grid gap-px border border-[var(--line)] bg-[var(--line)] lg:grid-cols-3">
          {groups.map((depth, index) => {
            const meta = depthMeta[depth]
            const skills = groupSkills(depth)
            return (
              <Reveal key={depth} delay={index * 0.05} className="bg-[var(--bg)] p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`h-1.5 w-1.5 ${meta.dot}`} />
                    <span className={`font-mono text-[9px] uppercase tracking-[0.12em] ${meta.text}`}>{meta.label}</span>
                  </div>
                  <span className="font-mono text-[9px] text-[var(--faint)]">{String(skills.length).padStart(2, '0')}</span>
                </div>
                <p className="mt-3 text-[12px] leading-relaxed text-[var(--muted)]">{meta.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span key={`${skill.category}-${skill.name}`} className="tag">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </Reveal>
            )
          })}
        </div>
        <p className="mt-4 font-mono text-[9px] leading-relaxed text-[var(--faint)]">
          Depth labels are a snapshot of project practice, not a permanent ceiling. The categories overlap by design.
        </p>
      </section>

      <section className="page-shell section-sm">
        <SectionHeading
          index="01"
          label="By discipline"
          title={
            <>
              Six areas, one <span className="text-[#7f8879]">working system.</span>
            </>
          }
          description="The value is the seams: how an agent calls a backend, how a backend persists state, how a frontend makes it legible, and how the whole thing reaches a runtime."
        />

        <div className="mt-10 grid gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal key={category.title} delay={index * 0.04} className="group bg-[var(--bg)] p-6 transition-colors hover:bg-[#0e100e] md:p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--accent)]">{category.code}</span>
                <span className="font-mono text-[9px] text-[var(--faint)]">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.02em] text-[var(--paper)]">{category.title}</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-[var(--muted)]">{category.summary}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span key={skill.name} className="inline-flex items-center gap-1.5 border border-[var(--line)] px-2 py-1 font-mono text-[9px] text-[#b6bdb0]">
                    <span className={`h-1 w-1 ${depthMeta[skill.depth].dot}`} />
                    {skill.name}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--line)]">
        <div className="page-shell section-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mono-label mb-3">How the stack is chosen</p>
              <p className="font-display text-[clamp(1.5rem,3vw,2.3rem)] leading-tight tracking-[-0.03em] text-[var(--paper)]">
                Start with the boundary. Then pick the tool.
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                A managed backend can be the right call for a solo mobile product. A message broker is justified when
                side effects can be asynchronous. An agent is justified when the workflow needs judgement, not when a
                function would do.
              </p>
            </div>
            <Link to="/engineering" className="link-arrow shrink-0">
              See the engineering practice <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
