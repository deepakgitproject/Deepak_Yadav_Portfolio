import type { ReactNode } from 'react'

type SectionHeadingProps = {
  index: string
  label: string
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  className?: string
}

export default function SectionHeading({
  index,
  label,
  title,
  description,
  action,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`flex flex-col gap-8 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-3xl">
        <div className="eyebrow-row mb-5">
          <span className="mono-label accent">{index}</span>
          <span className="mono-label">{label}</span>
        </div>
        <h2 className="display-md text-[var(--paper)]">{title}</h2>
        {description && <p className="body-copy mt-5 max-w-2xl text-[0.98rem]">{description}</p>}
      </div>
      {action && <div className="shrink-0 pb-1">{action}</div>}
    </div>
  )
}
