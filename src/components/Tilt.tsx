import { useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react'

interface TiltProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  /** With an href the card is a link; without one it is a plain block. */
  href?: string
  target?: string
  rel?: string
}

/**
 * A card that tilts in 3D towards the mouse, with a soft shine under the
 * pointer, and springs back when the mouse leaves. Pass the card's own class
 * (skill-card, project-card...) as className.
 *
 * Does nothing for visitors who ask for reduced motion, or on touch screens.
 */
export function Tilt({ href, target, rel, children, ...rest }: TiltProps) {
  const cardRef = useRef<HTMLElement | null>(null)
  const shineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const card = cardRef.current
    const shine = shineRef.current
    if (!card || !shine) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Where the mouse wants the card (target) and where it is now (current), in degrees.
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let hovered = false
    let frame = 0

    const loop = () => {
      if (!hovered && Math.abs(currentX) < 0.05 && Math.abs(currentY) < 0.05) {
        currentX = 0
        currentY = 0
        card.style.transform = ''
        frame = 0
        return
      }
      currentX += (targetX - currentX) * 0.18
      currentY += (targetY - currentY) * 0.18
      card.style.transform = `perspective(900px) rotateX(${currentY}deg) rotateY(${currentX}deg) scale3d(1.025,1.025,1.025)`
      frame = requestAnimationFrame(loop)
    }

    const start = () => {
      if (!frame) frame = requestAnimationFrame(loop)
    }

    const onMove = (event: MouseEvent) => {
      const rect = card.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height
      targetX = (x - 0.5) * 20
      targetY = (y - 0.5) * -16
      shine.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%,rgba(255,255,255,0.18),transparent 55%)`
    }

    const onEnter = () => {
      hovered = true
      start()
    }

    const onLeave = () => {
      hovered = false
      targetX = 0
      targetY = 0
      shine.style.background = 'transparent'
      start()
    }

    card.addEventListener('mousemove', onMove)
    card.addEventListener('mouseenter', onEnter)
    card.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      card.removeEventListener('mousemove', onMove)
      card.removeEventListener('mouseenter', onEnter)
      card.removeEventListener('mouseleave', onLeave)
      card.style.transform = ''
    }
  }, [])

  const setCard = (node: HTMLElement | null) => {
    cardRef.current = node
  }

  const content = (
    <>
      {children}
      <div ref={shineRef} className="tilt-shine" aria-hidden="true" />
    </>
  )

  return href ? (
    <a ref={setCard} href={href} target={target} rel={rel} {...rest}>
      {content}
    </a>
  ) : (
    <div ref={setCard} {...rest}>
      {content}
    </div>
  )
}
