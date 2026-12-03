import { Link } from 'react-router-dom'

export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="cursor-target group flex items-center gap-3" onClick={onClick} data-cursor-label="Home">
      <span
        aria-hidden="true"
        className="relative flex h-9 w-9 items-center justify-center border border-[var(--line-strong)] font-mono text-[11px] font-medium tracking-tight text-[var(--paper)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
      >
        DY
        <span className="absolute -right-px -top-px h-1.5 w-1.5 bg-[var(--accent)]" />
      </span>
      <span className="hidden flex-col leading-none sm:flex" aria-hidden="true">
        <span className="font-display text-[13px] font-medium tracking-tight text-[var(--paper)]">Deepak Yadav</span>
        <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-[var(--faint)]">Forward Deployed Engineer</span>
      </span>
      <span className="sr-only">Deepak Yadav — home</span>
    </Link>
  )
}
