/** The green "Open to work" pill with a pulsing dot. */
export function StatusPill({ label, detail }: { label: string; detail?: string }) {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full border border-accent-fill/35 bg-accent-soft py-1.5 pr-4 pl-3 text-sm font-semibold text-accent">
      <span aria-hidden="true" className="relative flex size-2.5">
        <span className="absolute inline-flex size-full rounded-full bg-accent-fill opacity-70 motion-safe:animate-ping" />
        <span className="relative inline-flex size-2.5 rounded-full bg-accent-fill" />
      </span>
      <span>
        {label}
        {detail && <span className="font-medium"> · {detail}</span>}
      </span>
    </p>
  )
}
