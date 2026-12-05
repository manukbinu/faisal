import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../../hooks/useInView.ts'
import { cx } from '../../lib/ui.ts'

interface RevealProps {
  children: ReactNode
  /** Milliseconds to wait, for staggering neighbours. */
  delay?: number
  className?: string
}

/** Fades its content in the first time it scrolls into view. Styles: .reveal in index.css. */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const style = { '--reveal-delay': `${delay}ms` } as CSSProperties

  return (
    <div ref={ref} data-visible={inView} style={style} className={cx('reveal', className)}>
      {children}
    </div>
  )
}
