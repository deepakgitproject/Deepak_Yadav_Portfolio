import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Github, Linkedin } from '../components/BrandIcons'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import usePageMeta from '../hooks/usePageMeta'
import { profile } from '../data/site'

const channels = [
  {
    label: 'Email',
    value: profile.links.email,
    href: `mailto:${profile.links.email}`,
    icon: Mail,
    note: 'The most direct route. Include the problem, the context, and the timeline.',
  },
  {
    label: 'LinkedIn',
    value: 'deepak-yadav-950aab202',
    href: profile.links.linkedin,
    icon: Linkedin,
    note: 'Professional history, messages, and a slower but durable conversation.',
  },
  {
    label: 'GitHub',
    value: 'deepakgitproject',
    href: profile.links.github,
    icon: Github,
    note: 'Public repositories, commit history, and the source behind the case studies.',
  },
]

const goodFit = [
  'Forward-deployed and solutions engineering roles',
  'Applied AI, agentic systems, and LLM application work',
  'Backend or full-stack engineering with a deployment angle',
  'Teams that value clear architecture and honest scope',
]

export default function Contact() {
  usePageMeta(
    'Contact — Deepak Yadav',
    'Contact Deepak Yadav, Forward Deployed Engineer working across applied AI, backend engineering, full-stack products, and cloud deployment.',
  )

  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timeout = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timeout)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${profile.links.email}`
    }
  }

  return (
    <>
      <PageHeader
        index="07"
        label="Contact"
        title={
          <>
            Start with the <span className="accent">problem.</span>
          </>
        }
        intro={
          <p>
            The best conversations begin with a real constraint: a system that needs to work, a workflow that needs to
            be clearer, or a team that needs another engineer close to the problem. Tell me what you are trying to make
            happen.
          </p>
        }
        meta={[
          { label: 'Base', value: 'Etawah, Uttar Pradesh' },
          { label: 'Timezone', value: 'IST · UTC +5:30' },
          { label: 'Status', value: 'Open to conversations' },
          { label: 'Response', value: 'Usually within a few days' },
        ]}
        aside={
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)]">
              <MapPin size={13} /> India
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)]">
              <Clock size={13} /> IST
            </span>
          </div>
        }
      />

      <section className="page-shell section-sm">
        <div className="grid gap-px border border-[var(--line)] bg-[var(--line)] lg:grid-cols-[1.15fr_0.85fr]">
          <div className="bg-[#0c0e0c] p-6 md:p-10">
            <p className="mono-label accent">Direct line</p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,4vw,3rem)] leading-[1.02] tracking-[-0.04em] text-[var(--paper)]">
              Email is the shortest path.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--muted)]">
              No contact form, no routing layer, no autoresponder. A direct message reaches me and keeps the context
              intact.
            </p>

            <div className="mt-8 border border-[var(--line-strong)]">
              <div className="flex flex-wrap items-center justify-between gap-4 p-4">
                <a
                  href={`mailto:${profile.links.email}`}
                  className="break-all font-display text-[clamp(1.05rem,2.2vw,1.5rem)] tracking-[-0.02em] text-[var(--paper)] transition-colors hover:text-[var(--accent)]"
                >
                  {profile.links.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="cursor-target inline-flex shrink-0 items-center gap-2 border border-[var(--line-strong)] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  aria-label="Copy email address"
                  data-cursor-label="Copy"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="border-t border-[var(--line)] px-4 py-3">
                <p className="font-mono text-[9px] leading-relaxed text-[var(--faint)]" aria-live="polite">
                  {copied ? 'Address copied to clipboard.' : 'Opens your default mail client.'}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.links.email}`} className="btn btn-primary cursor-target" data-cursor-label="Email">
                Write an email <ArrowUpRight size={14} />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-ghost cursor-target"
                data-cursor-label="LinkedIn"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>

          <div className="bg-[var(--bg)] p-6 md:p-10">
            <p className="mono-label accent">A useful first message</p>
            <ul className="mt-5 space-y-4">
              {[
                ['The context', 'What the team or product is trying to do.'],
                ['The constraint', 'The part that is hard, unclear, or currently blocked.'],
                ['The role', 'What you need this person to own.'],
                ['The timeline', 'When a decision or a start date matters.'],
              ].map(([title, detail], index) => (
                <li key={title} className="grid grid-cols-[1.75rem_1fr] gap-3">
                  <span className="font-mono text-[9px] text-[var(--accent)]">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-display text-sm font-medium text-[var(--paper)]">{title}</p>
                    <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--muted)]">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-[var(--line)] pt-4 font-mono text-[9px] leading-relaxed text-[var(--faint)]">
              Availability is a conversation, not a calendar link.
            </p>
          </div>
        </div>
      </section>

      <section className="page-shell section-sm">
        <div className="mb-6 flex items-center justify-between border-b border-[var(--line)] pb-3">
          <p className="mono-label">Elsewhere</p>
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--faint)]">03 channels</span>
        </div>
        <div className="grid gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
          {channels.map((channel, index) => {
            const Icon = channel.icon
            return (
              <Reveal key={channel.label} delay={index * 0.05} className="bg-[var(--bg)] p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <Icon size={17} className="text-[var(--accent)]" strokeWidth={1.5} />
                  <span className="font-mono text-[9px] text-[var(--faint)]">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">
                  {channel.label}
                </p>
                <a
                  href={channel.href}
                  target={channel.href.startsWith('http') ? '_blank' : undefined}
                  rel={channel.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                  className="mt-1 inline-flex items-center gap-2 break-all font-display text-base text-[var(--paper)] transition-colors hover:text-[var(--accent)]"
                >
                  {channel.value}
                  <ArrowUpRight size={13} className="shrink-0 text-[var(--faint)]" />
                </a>
                <p className="mt-3 text-[12px] leading-relaxed text-[var(--muted)]">{channel.note}</p>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[#0c0e0c]">
        <div className="page-shell section-sm">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="mono-label accent">Where I fit</p>
              <h2 className="mt-4 display-md text-[var(--paper)]">
                Close to the problem, <span className="text-[#7f8879]">accountable for the build.</span>
              </h2>
            </div>
            <div>
              <ul className="grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
                {goodFit.map((item) => (
                  <li key={item} className="flex gap-3 bg-[#0c0e0c] p-4 text-[13px] leading-relaxed text-[#b6bdb0]">
                    <Check size={14} className="mt-0.5 shrink-0 text-[var(--accent)]" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                {profile.availability} I am equally comfortable discussing an architecture, debugging a deployment, or
                writing the first version of an integration.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
