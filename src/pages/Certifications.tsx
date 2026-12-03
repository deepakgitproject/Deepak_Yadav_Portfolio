import { ArrowUpRight, BadgeCheck, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import usePageMeta from '../hooks/usePageMeta'
import { certifications } from '../data/site'

const categoryOrder = ['AI & Agents', 'Machine Learning', 'Cloud & DevOps', 'Data', 'Frontend'] as const

export default function Certifications() {
  usePageMeta(
    'Certifications — Deepak Yadav',
    'Verified certifications and training of Deepak Yadav across AI agents, generative AI, machine learning, cloud, DevOps, data, and frontend development.',
  )

  const groups = categoryOrder
    .map((category) => ({
      category,
      items: certifications.filter((certification) => certification.category === category),
    }))
    .filter((group) => group.items.length > 0)

  return (
    <>
      <PageHeader
        index="06"
        label="Credentials"
        title={
          <>
            Proof of study, not a <span className="text-[#7f8879]">personality.</span>
          </>
        }
        intro={
          <p>
            A selected record of structured learning across AI agents, generative AI, machine learning, cloud, DevOps,
            data, and frontend development. Titles, issuers, and recipients were checked against the certificate files
            where text was available.
          </p>
        }
        meta={[
          { label: 'Credentials shown', value: `${certifications.length}` },
          { label: 'Period', value: '2023 — 2025' },
          { label: 'Providers', value: 'Coursera · Infosys · NPTEL' },
          { label: 'Verification', value: 'Text-checked where possible' },
        ]}
      />

      <section className="page-shell section-sm">
        <div className="flex flex-wrap items-center gap-3 border border-[var(--line)] bg-[#0d0f0d] p-4">
          <BadgeCheck size={16} className="text-[var(--accent)]" strokeWidth={1.5} />
          <p className="max-w-3xl font-mono text-[10px] leading-relaxed text-[var(--muted)]">
            Selected credentials only. The archive also contains older coursework and image-only certificates; those are
            excluded until their titles and recipients are visually confirmed. No borrowed or unverified certificate is
            displayed here.
          </p>
        </div>
      </section>

      <section className="page-shell section-sm">
        <div className="space-y-14">
          {groups.map((group, groupIndex) => (
            <div key={group.category}>
              <div className="mb-5 flex items-center justify-between border-b border-[var(--line)] pb-3">
                <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[var(--paper)]">
                  {group.category}
                </h2>
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--faint)]">
                  {String(group.items.length).padStart(2, '0')} credentials
                </span>
              </div>
              <div className="grid gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
                {group.items.map((certification, index) => (
                  <Reveal
                    key={certification.title}
                    delay={groupIndex * 0.03 + index * 0.03}
                    className="group flex flex-col justify-between bg-[var(--bg)] p-6 transition-colors hover:bg-[#0e100e] md:p-7"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--accent)]">
                          {certification.date}
                        </span>
                        <BadgeCheck size={15} className="text-[var(--faint)] transition-colors group-hover:text-[var(--accent)]" strokeWidth={1.5} />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-medium leading-snug tracking-[-0.02em] text-[var(--paper)]">
                        {certification.title}
                      </h3>
                      <p className="mt-1.5 text-[12px] text-[#9aa394]">{certification.issuer}</p>
                      <p className="mt-3 text-[12px] leading-relaxed text-[var(--muted)]">{certification.note}</p>
                    </div>
                    {certification.verify && (
                      <a
                        href={certification.verify}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-5 inline-flex w-fit items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                      >
                        Verify credential <ExternalLink size={11} />
                      </a>
                    )}
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--line)]">
        <div className="page-shell section-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mono-label mb-3">Continuous learning</p>
              <p className="font-display text-[clamp(1.5rem,3vw,2.3rem)] leading-tight tracking-[-0.03em] text-[var(--paper)]">
                Credentials mark the start of a practice, not the end.
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                The projects are the real test: can the concepts survive a build, a review, and a deployment? The
                certification list is supporting evidence, not the argument.
              </p>
            </div>
            <Link to="/projects" className="link-arrow shrink-0">
              Examine the work <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
