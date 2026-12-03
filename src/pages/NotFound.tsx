import { ArrowLeft, ArrowUpRight, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'

const routes = [
  { label: 'Selected work', to: '/projects', detail: 'Case studies and the build log' },
  { label: 'About', to: '/about', detail: 'Background, philosophy, and trajectory' },
  { label: 'Experience', to: '/experience', detail: 'Roles, training, and contributions' },
  { label: 'Contact', to: '/contact', detail: 'Start a conversation' },
]

export default function NotFound() {
  usePageMeta(
    'Page not found — Deepak Yadav',
    'The requested page could not be found. Return to the portfolio index.',
  )

  return (
    <div className="page-shell page-content">
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
        <div className="flex items-center gap-3">
          <span className="mono-label accent">404</span>
          <span className="mono-label">Off the map</span>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">Deepak Yadav / 2026</span>
      </div>

      <div className="grid gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent)]">No route matched</p>
          <h1 className="display-lg mt-4 max-w-3xl text-[var(--paper)]">
            This page is <span className="text-[#7f8879]">not in the index.</span>
          </h1>
          <p className="body-lg mt-6 max-w-xl">
            The address may have changed, the case study may not exist, or the link was mistyped. The work is still one
            step away.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={14} /> Back home
            </Link>
            <Link to="/projects" className="btn btn-ghost">
              Browse the work <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="border border-[var(--line)] self-start">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--paper)]">Suggested routes</span>
            <Compass size={14} className="text-[var(--accent)]" strokeWidth={1.5} />
          </div>
          <div className="divide-y divide-[var(--line)]">
            {routes.map((route, index) => (
              <Link
                key={route.to}
                to={route.to}
                className="group flex items-center justify-between gap-4 px-4 py-4 transition-colors hover:bg-[#0e100e]"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[9px] text-[var(--faint)]">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-display text-sm font-medium text-[var(--paper)] transition-colors group-hover:text-[var(--accent)]">
                      {route.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--muted)]">{route.detail}</p>
                  </div>
                </div>
                <ArrowUpRight
                  size={13}
                  className="shrink-0 text-[var(--faint)] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
