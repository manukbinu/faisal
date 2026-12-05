import { useEffect, useState } from 'react'
import { useInView } from '../../hooks/useInView.ts'

interface CountUpProps {
  /** The final text, for example "15+" or "2022". Text with no number is shown as it is. */
  value: string
  /** The number the count starts from. */
  from?: number
  /** Length of the animation in milliseconds. */
  duration?: number
}

// Splits "15+" into an optional prefix, the number and whatever follows it.
const NUMBER = /^(\D*)(\d[\d,]*)(.*)$/

// Fast at first, then settling gently on the final number.
const easeOutCubic = (progress: number) => 1 - (1 - progress) ** 3

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Counts a number up to its final value the first time it scrolls into view.
 *
 * Visitors who ask for reduced motion see the final value at once, and screen
 * readers are always given the final value rather than the numbers in between.
 */
export function CountUp({ value, from = 0, duration = 1600 }: CountUpProps) {
  const match = NUMBER.exec(value)
  const target = match ? Number(match[2].replace(/,/g, '')) : null

  const { ref, inView } = useInView<HTMLSpanElement>()
  const [current, setCurrent] = useState(() =>
    target === null || prefersReducedMotion() ? target : from,
  )

  useEffect(() => {
    if (target === null || !inView || prefersReducedMotion()) return

    let frame = 0
    let startTime: number | undefined
    const tick = (now: number) => {
      startTime ??= now
      const progress = Math.min((now - startTime) / duration, 1)
      setCurrent(Math.round(from + (target - from) * easeOutCubic(progress)))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, from, duration, inView])

  if (!match || current === null) return <>{value}</>

  const [, prefix, digits, suffix] = match
  // Keep thousands separators only when the original text had them ("2022" stays "2022").
  const shown = digits.includes(',') ? current.toLocaleString('en-US') : String(current)

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {prefix}
        {shown}
        {suffix}
      </span>
      <span className="sr-only">{value}</span>
    </>
  )
}
