import gsap from 'gsap'
import { useLayoutEffect, useRef } from 'react'
import { profile } from '../data/profile.ts'
import { SEEN_KEY } from '../lib/intro.ts'

interface IntroProps {
  /** The curtain is about to open: start the page's own entrance. */
  onReveal: () => void
  /** The curtain is gone: remove the intro. */
  onDone: () => void
}

export function Intro({ onReveal, onDone }: IntroProps) {
  const root = useRef<HTMLDivElement>(null)
  const skip = useRef<() => void>(() => {})

  useLayoutEffect(() => {
    let revealed = false
    const reveal = () => {
      if (revealed) return
      revealed = true
      try {
        sessionStorage.setItem(SEEN_KEY, '1')
      } catch {
        // Storage is blocked: the intro just plays again next time.
      }
      onReveal()
    }

    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    let timeline: gsap.core.Timeline
    const context = gsap.context(() => {
      timeline = gsap
        .timeline({ defaults: { ease: 'power3.out' }, onComplete: onDone })
        .fromTo('.intro-progress', { scaleX: 0 }, { scaleX: 1, duration: 2.6, ease: 'power1.inOut' }, 0)
        .fromTo('.intro-ring', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' }, 0.1)
        .from('.intro-initials', { scale: 0.6, opacity: 0, duration: 0.7, ease: 'back.out(1.8)' }, 0.45)
        .from('.intro-letter', { yPercent: 115, duration: 0.7, stagger: 0.035 }, 0.8)
        .from('.intro-title', { y: 14, opacity: 0, duration: 0.5, stagger: 0.12 }, 1.55)
        .addLabel('exit', 2.8)
        .to('.intro-content, .intro-track, .intro-skip', { y: -30, opacity: 0, duration: 0.4, ease: 'power2.in' }, 'exit')
        .call(reveal, [], 'exit+=0.4')
        .to('.intro-panel-top', { yPercent: -100, duration: 0.85, ease: 'power4.inOut' }, 'exit+=0.4')
        .to('.intro-panel-bottom', { yPercent: 100, duration: 0.85, ease: 'power4.inOut' }, 'exit+=0.4')
    }, root)

    skip.current = () => timeline.seek('exit+=0.4', false)

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') skip.current()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = overflow
      context.revert()
    }
  }, [onReveal, onDone])

  return (
    <div className="intro" ref={root}>
      <div className="intro-panel intro-panel-top" />
      <div className="intro-panel intro-panel-bottom" />

      <div className="intro-content">
        <div className="intro-mark" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <circle className="intro-ring" cx="50" cy="50" r="47" pathLength="1" />
          </svg>
          <span className="intro-initials">{profile.fullName.split(' ').map((word) => word[0]).join('')}</span>
        </div>

        <p className="intro-name">
          <span className="sr-only">{profile.fullName}</span>
          {profile.fullName.split(' ').map((word, i) => (
            <span className="intro-word" aria-hidden="true" key={i}>
              {Array.from(word).map((letter, j) => (
                <span className="intro-letter" key={j}>
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </p>

        <p className="intro-titles">
          {profile.hero.titles.map((title) => (
            <span className="intro-title" key={title}>
              {title}
            </span>
          ))}
        </p>
      </div>

      <div className="intro-track" aria-hidden="true">
        <div className="intro-progress" />
      </div>

      <button type="button" className="intro-skip" onClick={() => skip.current()}>
        Skip intro
      </button>
    </div>
  )
}
