import gsap from 'gsap'
import { useEffect, useRef, type AnchorHTMLAttributes } from 'react'

interface MagneticLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
}

/**
 * A link that is pulled towards the mouse while hovered and snaps back
 * elastically when the mouse leaves. Used for the main calls to action.
 */
export function MagneticLink({ href, children, ...rest }: MagneticLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const link = linkRef.current
    if (!link) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onMove = (event: MouseEvent) => {
      const rect = link.getBoundingClientRect()
      const dx = event.clientX - (rect.left + rect.width / 2)
      const dy = event.clientY - (rect.top + rect.height / 2)
      gsap.to(link, { x: dx * 0.4, y: dy * 0.4, duration: 0.25, ease: 'power2.out', overwrite: true })
    }

    const onEnter = () => window.addEventListener('mousemove', onMove)

    const onLeave = () => {
      window.removeEventListener('mousemove', onMove)
      gsap.to(link, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,0.4)', overwrite: true })
    }

    link.addEventListener('mouseenter', onEnter)
    link.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      link.removeEventListener('mouseenter', onEnter)
      link.removeEventListener('mouseleave', onLeave)
      gsap.killTweensOf(link)
      gsap.set(link, { clearProps: 'transform' })
    }
  }, [])

  return (
    <a ref={linkRef} href={href} {...rest}>
      {children}
    </a>
  )
}
