import { ArrowUpRight, FileCheck2, GitPullRequest, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import usePageMeta from '../hooks/usePageMeta'
import { contributions, experience } from '../data/site'

const practices = [
  {
    title: 'Requirement to architecture',
    body: 'Work from the business constraint, not the framework. Define the boundary, the data flow, and the failure modes before committing to implementation.',
  },
  {
    title: 'Build with the delivery team',
    body: 'Forward-deployed work sits close to stakeholders. Communication, documentation, and an honest status update are part of the engineering.',
  },
  {
    title: 'Own the deployment path',
    body: 'A feature is not done at the merge. Containerisation, environment configuration, release checks, and observability are part of the build.',
  },
  {
    title: 'Leave the next engineer a map',
    body: 'Architecture notes, clear interfaces, and documented decisions reduce the cost of the next change.',
  },
]

export default function Experience() {
  usePageMeta(
    'Experience — Deepak Yadav',
    'Professional experience of Deepak Yadav: Forward Deployed Engineer at Hitachi Digital One, following the GlobalLogic transition, with applied AI and engineering training.',
  )

  return (
    <>
      <PageHeader
        index="03"
        label="Experience"
        title={
          <>
            Deployed close to <span className="text-[#7f8879]">the problem.</span>
          </>
        }
        intro={
          <p>
            My professional path started at GlobalLogic, which became part of Hitachi Digital One. The role combines
            applied AI, software engineering, deployment workflows, and the communication work that keeps a build aligned
            with the people who need it.
          </p>
        }
        meta={[
          { label: 'Role', value: 'Forward Deployed Engineer' },
          { label: 'Company', value: 'Hitachi Digital One' },
          { label: 'Transition', value: 'GlobalLogic → Hitachi' },
          { label: 'Focus', value: 'Applied AI · Delivery' },
        ]}
      />

      <section className="page-shell section-sm">
        <div className="grid gap-6 border border-[var(--line)] bg-[#0d0f0d] p-5 sm:grid-cols-3">
          {contributions.map((item) => (
            <div key={item.label} className="border-b border-[var(--line)] pb-4 last:border-b-0 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-5 sm:last:border-r-0">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">{item.label}</p>
              <p className="mt-2 font-display text-2xl font-medium tracking-[-0.03em] text-[var(--accent)]">{item.value}</p>
              <p className="mt-1 text-[12px] text-[var(--muted)]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-shell section-sm">
        <SectionHeading
          index="01"
          label="Timeline"
          title={
            <>
              Roles, training, and <span className="text-[#7f8879]">the path between them.</span>
            </>
          }
          description="The through-line is applied work: machine learning foundations, generative AI, agentic systems, and the engineering required to make them usable."
        />

        <div className="mt-10">
          {experience.map((item, index) => (
            <Reveal key={`${item.role}-${item.company}`} delay={index * 0.04}>
              <div className="timeline-item">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">
                    {String(index + 1).padStart(2, '0')} / {item.period}
                  </span>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--accent)]/80">
                    {item.context}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[clamp(1.3rem,2.6vw,2rem)] font-medium leading-tight tracking-[-0.03em] text-[var(--paper)]">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-[#b6bdb0]">{item.company}</p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{item.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.focus.map((focus) => (
                      <span key={focus} className="tag">
                        {focus}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 font-mono text-[9px] leading-relaxed text-[var(--faint)]">
          Employment dates and public project disclosures should be confirmed against official records at publication.
          This timeline avoids dates where they are not available.
        </p>
      </section>

      <section className="border-y border-[var(--line)] bg-[#0c0e0c]">
        <div className="page-shell section">
          <SectionHeading
            index="02"
            label="How I work"
            title={
              <>
                The role is part engineer, part <span className="accent">translator.</span>
              </>
            }
            description="A forward-deployed engineer has to understand the problem well enough to challenge the brief, then build something the team can actually run."
          />
          <div className="mt-10 grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
            {practices.map((practice) => (
              <Reveal key={practice.title} className="bg-[#0c0e0c] p-6 md:p-7">
                <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-[var(--paper)]">{practice.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{practice.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell section">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="mono-label accent">03 / Contribution</p>
            <h2 className="display-md mt-4 text-[var(--paper)]">
              Documentation is <span className="text-[#7f8879]">engineering.</span>
            </h2>
            <p className="body-copy mt-5 max-w-xl text-sm">
              Alongside the technical track, I have contributed to developer experience and team knowledge: a completed
              documentation milestone, GitLab collaboration and review, and a security guide merge request. These are
              small signals, but they reflect how I prefer to work — make the system easier for the next person.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/projects" className="link-arrow">
                See the systems <ArrowUpRight size={13} />
              </Link>
              <Link to="/engineering" className="link-arrow">
                Engineering practice <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { icon: FileCheck2, title: '9/9 documentation milestone', detail: 'Completed the full documentation set.' },
              { icon: GitPullRequest, title: 'Security guide merge request', detail: 'Contributed a developer-facing security guide through review.' },
              { icon: Users, title: 'GitLab collaboration', detail: 'Worked through branches, merge requests, and review feedback.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 border border-[var(--line)] p-4">
                <item.icon size={17} className="mt-0.5 shrink-0 text-[var(--accent)]" strokeWidth={1.5} />
                <div>
                  <p className="font-display text-sm font-medium text-[var(--paper)]">{item.title}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-[var(--muted)]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
