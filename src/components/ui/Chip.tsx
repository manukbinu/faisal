import type { ReactNode } from 'react'
import { cx } from '../../lib/ui.ts'

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full border border-line bg-subtle px-3 py-1 text-sm font-medium text-ink',
        className,
      )}
    >
      {children}
    </span>
  )
}
