import type { AnchorHTMLAttributes } from 'react'
import { buttonClasses, type ButtonSize, type ButtonVariant } from '../../lib/ui.ts'

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  variant?: ButtonVariant
  size?: ButtonSize
  /** Opens in a new tab, and says so to screen readers. */
  external?: boolean
}

/** A link styled as a button. Every call to action on the page is a link. */
export function ButtonLink({
  href,
  variant,
  size,
  external = false,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={buttonClasses(variant, size, className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}
