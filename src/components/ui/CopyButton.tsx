import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface CopyButtonProps {
  /** The text put on the clipboard. */
  value: string
  /** What it is, for screen readers: "email address", "phone number". */
  label: string
}

/** Small icon button for the navy contact card: copies a value and confirms it. */
export function CopyButton({ value, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard access can be refused; the text beside the button stays selectable.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="grid size-9 shrink-0 place-items-center rounded-lg text-on-feature-muted ring-1 ring-white/25 transition-colors ring-inset hover:bg-white/15 hover:text-on-feature"
    >
      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      {/* <output> is announced by screen readers when its text changes. */}
      <output className="sr-only">{copied ? `Copied ${label}` : ''}</output>
    </button>
  )
}
