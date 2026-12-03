import { ChevronRight } from 'lucide-react'
import type { DiagramColumn } from '../data/projects'

type ArchitectureDiagramProps = {
  title: string
  code: string
  columns: DiagramColumn[]
  footer?: string
}

export default function ArchitectureDiagram({ title, code, columns, footer }: ArchitectureDiagramProps) {
  return (
    <figure className="surface-card relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 bg-[var(--accent)]" aria-hidden="true" />
          <figcaption className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--paper)]">{title}</figcaption>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--faint)]">{code}</span>
      </div>

      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${title}: scrollable architecture diagram`}>
        <div className="flex min-w-[1040px] items-stretch gap-0 p-4 md:p-6">
          {columns.map((column, columnIndex) => (
            <div key={column.label} className="flex min-w-0 flex-1 items-stretch">
              <div className="flex w-full flex-col">
                <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-[var(--line)] pb-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {String(columnIndex + 1).padStart(2, '0')} / {column.label}
                  </span>
                  {column.caption && (
                    <span className="text-right font-mono text-[8px] uppercase tracking-[0.08em] text-[var(--faint)]">
                      {column.caption}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  {column.nodes.map((node) => (
                    <div
                      key={node.title}
                      className={`architecture-node ${node.accent ? '!border-[var(--accent-line)] !bg-[var(--accent-soft)]' : ''}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="node-title">{node.title}</p>
                        {node.meta && (
                          <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.08em] text-[var(--muted)]">
                            {node.meta}
                          </span>
                        )}
                      </div>
                      {node.detail && <p className="node-detail">{node.detail}</p>}
                    </div>
                  ))}
                </div>
              </div>

              {columnIndex < columns.length - 1 && (
                <div className="flex w-8 shrink-0 items-center justify-center self-center pt-8" aria-hidden="true">
                  <div className="flex flex-col items-center gap-1">
                    <span className="h-8 w-px bg-[var(--line)]" />
                    <ChevronRight size={13} className="text-[var(--faint)]" strokeWidth={1.4} />
                    <span className="h-8 w-px bg-[var(--line)]" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {footer && (
        <div className="border-t border-[var(--line)] px-4 py-3 font-mono text-[9px] leading-relaxed text-[var(--muted)] md:px-6">
          <span className="mr-2 text-[var(--accent)]">NOTE</span>
          {footer}
        </div>
      )}
    </figure>
  )
}
