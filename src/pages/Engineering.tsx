import { ArrowUpRight, Box, Cloud, Cpu, GitBranch, Terminal } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import usePageMeta from '../hooks/usePageMeta'
import { engineering } from '../data/site'

const pipelineIcons = [GitBranch, Terminal, Box, Cloud, Cpu]

const notes = [
  {
    title: 'Containers made the boundary real',
    body: 'Docker and Compose turn "it works on my machine" into a reproducible topology. The useful lesson is not the command list; it is deciding what belongs in one container and what should stay a separate service.',
  },
  {
    title: 'Cloud is a set of trade-offs',
    body: 'Managed instance groups solve availability; a single VM solves cost. Object storage solves durability; a local volume solves speed. Naming the trade-off is more important than memorising the console.',
  },
  {
    title: 'Local models change the feedback loop',
    body: 'Ollama and Llama/Qwen experiments make model behaviour tangible without a per-token meter. The trade-off is latency and hardware; hosted Groq is the opposite. Having both is useful.',
  },
]

export default function Engineering() {
  usePageMeta(
    'Engineering — Deepak Yadav',
    'Cloud, DevOps, deployment, and local AI engineering practice by Deepak Yadav: Google Cloud, AWS, Docker, CI/CD, Kubernetes exposure, and model runtimes.',
  )

  return (
    <>
      <PageHeader
        index="05"
        label="Engineering"
        title={
          <>
            The last mile is <span className="text-[#7f8879]">also the work.</span>
          </>
        }
        intro={
          <p>
            Architecture is not complete until it runs somewhere. I have worked through cloud deployment labs, container
            workflows, CI/CD fundamentals, and local model runtimes — enough to understand the operational shape of the
            systems I build.
          </p>
        }
        meta={[
          { label: 'Cloud', value: 'Google Cloud · AWS' },
          { label: 'Runtime', value: 'Docker · Kubernetes' },
          { label: 'Delivery', value: 'CI/CD · Artifact Registry' },
          { label: 'Local AI', value: 'Ollama · Llama · Qwen' },
        ]}
      />

      <section className="page-shell section-sm">
        <div className="border border-[var(--line)] bg-[#0c0e0c]">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--paper)]">Delivery path</span>
            <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--faint)]">Fig. 10 / build → observe</span>
          </div>
          <div className="grid gap-px bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-5">
            {engineering.pipeline.map((item, index) => {
              const Icon = pipelineIcons[index]
              return (
                <Reveal key={item.step} delay={index * 0.05} className="bg-[#0c0e0c] p-5">
                  <div className="flex items-center justify-between">
                    <Icon size={16} className="text-[var(--accent)]" strokeWidth={1.5} />
                    <span className="font-mono text-[9px] text-[var(--faint)]">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-medium text-[var(--paper)]">{item.step}</h3>
                  <p className="mt-1 font-mono text-[9px] leading-relaxed text-[var(--muted)]">{item.detail}</p>
                  {index < engineering.pipeline.length - 1 && (
                    <span className="mt-4 hidden font-mono text-[10px] text-[var(--faint)] lg:block">→</span>
                  )}
                </Reveal>
              )
            })}
          </div>
          <p className="border-t border-[var(--line)] px-4 py-3 font-mono text-[9px] leading-relaxed text-[var(--muted)]">
            A reference path, not a claim that every project uses every stage. The projects specify their actual deployment state.
          </p>
        </div>
      </section>

      <section className="page-shell section">
        <SectionHeading
          index="01"
          label="Cloud & runtime"
          title={
            <>
              Three environments, different <span className="accent">constraints.</span>
            </>
          }
          description={engineering.intro}
        />

        <div className="mt-10 grid gap-px border border-[var(--line)] bg-[var(--line)] lg:grid-cols-3">
          {engineering.groups.map((group, index) => (
            <Reveal key={group.code} delay={index * 0.05} className="bg-[var(--bg)] p-6 md:p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--accent)]">{group.code}</span>
                <span className="font-mono text-[9px] text-[var(--faint)]">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.03em] text-[var(--paper)]">{group.title}</h3>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--muted)]">{group.note}</p>
              <ul className="mt-6 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 border-b border-[var(--line)] pb-2 text-[13px] text-[#b6bdb0] last:border-b-0">
                    <span className="h-1 w-1 shrink-0 bg-[var(--accent)]/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[#0c0e0c]">
        <div className="page-shell section">
          <SectionHeading
            index="02"
            label="Working notes"
            title={
              <>
                What the labs <span className="text-[#7f8879]">actually taught.</span>
              </>
            }
            description="A short set of engineering observations from deployment, container, and local-model work."
          />
          <div className="mt-10 grid gap-px border border-[var(--line)] bg-[var(--line)] lg:grid-cols-3">
            {notes.map((note, index) => (
              <Reveal key={note.title} delay={index * 0.05} className="bg-[#0c0e0c] p-6 md:p-7">
                <span className="index-number">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-5 font-display text-lg font-medium leading-snug tracking-[-0.02em] text-[var(--paper)]">
                  {note.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{note.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell section">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="mono-label accent">03 / Operating principles</p>
            <h2 className="display-md mt-4 text-[var(--paper)]">
              Make it runnable. Then make it <span className="text-[#7f8879]">observable.</span>
            </h2>
            <div className="prose-editorial mt-6">
              <p>
                A deployment is a sequence of assumptions: the image has the right dependencies, the environment has the
                right secrets, the service can reach its database, and the health check reflects reality. I try to make
                those assumptions explicit.
              </p>
              <p>
                Where I have not yet operated a system at scale, I say so. The goal is not to perform seniority; it is to
                show how I reason about the runtime and where I would go next.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/projects" className="link-arrow">
                See deployment-aware projects <ArrowUpRight size={13} />
              </Link>
              <Link to="/skills" className="link-arrow">
                Full capability map <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>

          <div className="border border-[var(--line)]">
            <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--paper)]">Pre-flight checklist</span>
              <span className="font-mono text-[8px] text-[var(--faint)]">mental model</span>
            </div>
            <div className="divide-y divide-[var(--line)]">
              {[
                ['Config', 'Environment variables, secrets, and build-time vs runtime values.'],
                ['Network', 'Ports, DNS, health checks, and the path from client to service.'],
                ['Data', 'Migrations, persistent volumes, backups, and connection limits.'],
                ['Identity', 'Who can call what, and where the trust boundary actually sits.'],
                ['Failure', 'What happens when a dependency is slow, unavailable, or returns garbage.'],
                ['Cost', 'Which resource is billed by time, by request, or by stored byte.'],
              ].map(([title, detail], index) => (
                <div key={title} className="grid grid-cols-[2rem_1fr] gap-3 px-4 py-3">
                  <span className="font-mono text-[9px] text-[var(--accent)]">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-display text-sm font-medium text-[var(--paper)]">{title}</p>
                    <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--muted)]">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
