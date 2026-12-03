import type { ReactNode } from 'react'

type PageHeaderProps = {
  index: string
  label: string
  title: ReactNode
  intro?: ReactNode
  meta?: { label: string; value: string }[]
  aside?: ReactNode
}

export default function PageHeader({ index, label, title, intro, meta, aside }: PageHeaderProps) {
  return (
    <header className="page-shell page-content">
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
        <div className="flex items-center gap-3">
          <span className="mono-label accent">{index}</span>
          <span className="mono-label">{label}</span>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">Deepak Yadav / 2026</span>
      </div>

      <div className="grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.6fr)] lg:gap-16">
        <div>
          <h1 className="display-lg max-w-4xl text-[var(--paper)]">{title}</h1>
          {intro && <div className="body-lg mt-7 max-w-2xl">{intro}</div>}
        </div>
        <div className="flex flex-col justify-end gap-6">
          {aside}
          {meta && (
            <div className="border border-[var(--line)]">
              {meta.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] px-4 py-3 last:border-b-0"
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--faint)]">{item.label}</span>
                  <span className="text-right text-[12px] text-[#c6cdc0]">{item.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
