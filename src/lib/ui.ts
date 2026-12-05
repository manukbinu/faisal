/** Joins class names, skipping empty values. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export type ButtonVariant = 'whatsapp' | 'primary' | 'outline' | 'ghost' | 'light' | 'inverse'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center rounded-xl font-semibold whitespace-nowrap transition duration-200 active:translate-y-px'

const variants: Record<ButtonVariant, string> = {
  // The one green-filled button on the page.
  whatsapp: 'bg-accent-fill text-on-accent shadow-card hover:brightness-110',
  primary: 'bg-brand text-on-brand shadow-card hover:brightness-110',
  outline: 'border border-line bg-surface text-ink hover:bg-subtle',
  ghost: 'text-ink hover:bg-subtle',
  // For use on the navy contact card.
  light: 'bg-on-feature text-feature hover:brightness-95',
  inverse: 'bg-white/10 text-on-feature ring-1 ring-inset ring-white/25 hover:bg-white/20',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 gap-2 px-3.5 text-sm',
  md: 'h-11 gap-2 px-4 text-sm',
  lg: 'h-12 gap-2 px-3 text-[0.9375rem] sm:px-5 sm:text-base',
}

export function buttonClasses(
  variant: ButtonVariant = 'outline',
  size: ButtonSize = 'md',
  extra?: string,
): string {
  return cx(base, variants[variant], sizes[size], extra)
}
