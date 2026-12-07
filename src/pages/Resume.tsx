import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, Mail, MapPin, Phone, Printer } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Github, Linkedin } from '../components/BrandIcons'
import usePageMeta from '../hooks/usePageMeta'
import { resume, type ResumeEntry } from '../data/resume'
import './resume.css'

/** Renders **bold** markers as <strong>. */
function rich(text: string): ReactNode {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))
}

/** A4 width at 96dpi (210mm) used to scale the sheet down on narrow screens. */
const PAPER_PX = (210 / 25.4) * 96

function useSheetScale() {
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const update = () => setScale(Math.min(1, (document.documentElement.clientWidth - 24) / PAPER_PX))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return scale
}

function Heading({ children }: { children: ReactNode }) {
  return <h2 className="rs-h">{children}</h2>
}

function Entry({ entry }: { entry: ResumeEntry }) {
  return (
    <div className="rs-entry">
      <div className="rs-row">
        <div className="rs-row-title">
          <span className="rs-title">{entry.title}</span>
          {entry.detail && (
            <>
              {' | '}
              {entry.detailLabel && <span className="rs-detail-label">{entry.detailLabel} </span>}
              {entry.detail}
            </>
          )}
        </div>
        {entry.date && <span className="rs-date">{entry.date}</span>}
      </div>
      {entry.bullets && (
        <ul className="rs-list">
          {entry.bullets.map((bullet) => (
            <li key={bullet}>{rich(bullet)}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Resume() {
  usePageMeta(
    'Résumé — Deepak Yadav',
    'Print-ready résumé for Deepak Yadav: Forward Deployed Engineer across applied AI, agentic systems, backend engineering, full-stack development, and cloud deployment.',
  )
  const scale = useSheetScale()
  const { contact, links } = resume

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
          </div>
          <button type="button" onClick={() => window.print()} className="btn btn-primary shrink-0">
            <Printer size={14} /> Print / save PDF
          </button>
        </div>
      </div>

      <div className="rs-stage">
        <article className="rs-paper" style={{ zoom: scale }} aria-label={`Résumé of ${resume.name}`}>
          <header>
            <h1 className="rs-name">{resume.name}</h1>
            <div className="rs-contact">
              <span className="rs-contact-item">
                <Phone aria-hidden="true" /> {contact.phone}
              </span>
              <span className="rs-sep">|</span>
              <span className="rs-contact-item">
                <Mail aria-hidden="true" />
                <a className="rs-email" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </span>
              <span className="rs-sep">|</span>
              <span className="rs-contact-item">
                <MapPin aria-hidden="true" /> {contact.location}
              </span>
            </div>
            <div className="rs-contact">
              <span className="rs-contact-item">
                <Linkedin aria-hidden="true" />
                <a className="rs-link" href={links.linkedin.href} target="_blank" rel="noreferrer noopener">
                  {links.linkedin.label}
                </a>
              </span>
              <span className="rs-sep">|</span>
              <span className="rs-contact-item">
                <Github aria-hidden="true" />
                <a className="rs-link" href={links.github.href} target="_blank" rel="noreferrer noopener">
                  {links.github.label}
                </a>
              </span>
            </div>
          </header>

          <section>
            <Heading>Professional Summary</Heading>
            <p className="rs-p">{resume.summary}</p>
          </section>

          <section>
            <Heading>Skills</Heading>
            {resume.skills.map((skill) => (
              <p key={skill.label} className="rs-skill">
                <span className="rs-label">{skill.label}:</span> {skill.text}
              </p>
            ))}
          </section>

          <section>
            <Heading>Projects</Heading>
            {resume.projects.map((entry) => (
              <Entry key={entry.title} entry={entry} />
            ))}
          </section>

          <section>
            <Heading>Experience</Heading>
            {resume.experience.map((entry) => (
              <Entry key={entry.title} entry={entry} />
            ))}
          </section>

          <section>
            <Heading>Achievements</Heading>
            <ul className="rs-list">
              {resume.achievements.map((item) => (
                <li key={item}>{rich(item)}</li>
              ))}
            </ul>
          </section>

          <section>
            <Heading>Certifications</Heading>
            <ul className="rs-cert-list">
              {resume.certifications.map((cert) => (
                <li key={cert.title}>
                  <div className="rs-row rs-cert-row">
                    <div className="rs-row-title">
                      {cert.title} {'| '}
                      <Fragment>
                        <a className="rs-cert-link" href={cert.issuerUrl} target="_blank" rel="noreferrer noopener">
                          {cert.issuer}
                        </a>
                      </Fragment>
                    </div>
                    <span className="rs-date">{cert.date}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <Heading>Education</Heading>
            {resume.education.map((entry) => (
              <Entry key={`${entry.title}${entry.detail}`} entry={entry} />
            ))}
          </section>
        </article>
      </div>
    </>
  )
}
