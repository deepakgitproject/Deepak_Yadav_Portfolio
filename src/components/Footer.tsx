import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Github, Linkedin } from './BrandIcons'
import { profile } from '../data/site'

const footerNav = [
  { label: 'Work', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Skills', to: '/skills' },
  { label: 'Engineering', to: '/engineering' },
  { label: 'Certifications', to: '/certifications' },
]

export default function Footer() {
  return (
    <footer className="no-print border-t border-[var(--line)]">
      <div className="page-shell">
        <div className="grid gap-12 py-16 md:grid-cols-[1.4fr_0.6fr_0.6fr] md:py-24">
          <div>
            <p className="mono-label mb-5">Next conversation</p>
            <h2 className="display-md max-w-xl text-[var(--paper)]">
              Have a problem worth <span className="accent">solving?</span>
            </h2>
            <p className="body-copy mt-5 max-w-md text-sm">
              I am interested in applied AI systems, forward-deployed engineering, and teams that care about the distance
              between an idea and a working product.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-primary cursor-target" data-cursor-label="Contact">
                Start a conversation <ArrowUpRight size={14} />
              </Link>
              <Link to="/resume" className="btn btn-ghost cursor-target" data-cursor-label="Résumé">
                View résumé
              </Link>
            </div>
          </div>

          <div>
            <p className="mono-label mb-5">Index</p>
            <ul className="space-y-2.5">
              {footerNav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="cursor-target font-display text-sm text-[#b7beb1] transition-colors hover:text-[var(--accent)]"
                    data-cursor-label={item.label}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono-label mb-5">Elsewhere</p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="cursor-target group inline-flex items-center gap-2 font-display text-sm text-[#b7beb1] transition-colors hover:text-[var(--accent)]"
                  data-cursor-label="GitHub"
                >
                  <Github size={14} strokeWidth={1.5} /> GitHub
                  <ArrowUpRight size={11} className="text-[var(--faint)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="cursor-target group inline-flex items-center gap-2 font-display text-sm text-[#b7beb1] transition-colors hover:text-[var(--accent)]"
                  data-cursor-label="LinkedIn"
                >
                  <Linkedin size={14} strokeWidth={1.5} /> LinkedIn
                  <ArrowUpRight size={11} className="text-[var(--faint)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
              <li>
                <Link
                  to="/resume"
                  className="cursor-target group inline-flex items-center gap-2 font-display text-sm text-[#b7beb1] transition-colors hover:text-[var(--accent)]"
                  data-cursor-label="Résumé"
                >
                  Résumé <ArrowUpRight size={11} className="text-[var(--faint)]" />
                </Link>
              </li>
            </ul>
            <div className="mt-8 border-t border-[var(--line)] pt-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">Based in</p>
              <p className="mt-1.5 text-sm text-[#b7beb1]">{profile.location}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--line)] py-6 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--faint)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Deepak Yadav. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="status-dot status-pulse" />
            React · TypeScript · Vite
          </p>
        </div>
      </div>
    </footer>
  )
}
