import type { ReactNode } from 'react'
import { cx } from '../../lib/ui.ts'

/** Centres content at the site's 72rem reading width. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('mx-auto w-full max-w-6xl px-5 sm:px-8', className)}>{children}</div>
}
