import gsap from 'gsap'

/*
 * The page’s motion, ported from the reference portfolio’s effects.ts:
 *
 *   1. Hero canvas        drifting particle network and soft colour orbs
 *   2. Cursor spotlight   a glow that follows the mouse across the page
 *   3. Hero entrance      the hero’s text and photo arrive in sequence
 *   4. Scroll reveals     sections and cards animate in as they scroll into view
 *   5. Hero parallax      the background glows drift with the mouse
 *   6. Stat counters      the About numbers count up
 *   7. Skill bars         the proficiency bars fill
 *   8. Floating shapes    faint outlines drifting behind each section
 *
 * It works on class names in the page, so call initEffects() once everything
 * is rendered. It returns a function that undoes all of it. Visitors who ask
 * for reduced motion get none of it.
 *
 * One difference from the reference: scroll-triggered effects (4, 6 and 7) are
 * started by an IntersectionObserver instead of GSAP’s ScrollTrigger. The
 * animations are the same, but nothing has to be measured up front, which keeps
 * the page responsive while it loads on a phone.
 */
export function initEffects(): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const watcher = createScrollWatcher()
  const cleanups = [
    initHeroCanvas(),
    initCursorSpotlight(),
    initHeroEntrance(),
    initScrollReveal(watcher),
    initParallax(),
    initCounters(watcher),
    initSkillBars(watcher),
    initFloatingGeometrics(),
  ]

  return () => {
    watcher.disconnect()
    cleanups.forEach((cleanup) => cleanup())
  }
}

// ─── SCROLL WATCHER ──────────────────────────────────────────────────────────
type Play = () => void

interface ScrollWatcher {
  /**
   * Calls play once, when the top of the trigger first rises above a line
   * "start" percent down the screen (88 is the reference’s "top 88%").
   * A trigger already above that line plays straight away.
   */
  watch(trigger: Element, start: number, play: Play): void
  disconnect(): void
}

function createScrollWatcher(): ScrollWatcher {
  // One observer per start line; each remembers what to play for its triggers.
  const lines = new Map<number, { observer: IntersectionObserver; plays: Map<Element, Play[]> }>()

  const lineFor = (start: number) => {
    let line = lines.get(start)
    if (!line) {
      const plays = new Map<Element, Play[]>()
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const edge = entry.rootBounds?.bottom ?? (window.innerHeight * start) / 100
            // Not reached yet: still below the line.
            if (!entry.isIntersecting && entry.boundingClientRect.top >= edge) continue
            observer.unobserve(entry.target)
            plays.get(entry.target)?.forEach((play) => play())
            plays.delete(entry.target)
          }
        },
        { rootMargin: `0px 0px -${100 - start}% 0px` },
      )
      line = { observer, plays }
      lines.set(start, line)
    }
    return line
  }

  return {
    watch(trigger, start, play) {
      const line = lineFor(start)
      const queued = line.plays.get(trigger)
      if (queued) queued.push(play)
      else {
        line.plays.set(trigger, [play])
        line.observer.observe(trigger)
      }
    },
    disconnect() {
      lines.forEach((line) => line.observer.disconnect())
      lines.clear()
    },
  }
}

// ─── 1. HERO CANVAS: animated particle network + reactive orbs ──────────────
function initHeroCanvas(): () => void {
  const hero = document.getElementById('hero')
  const heroBg = hero?.querySelector('.hero-bg')
  if (!hero || !heroBg) return () => {}

  const canvas = document.createElement('canvas')
  canvas.style.cssText =
    'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;opacity:0.85'
  heroBg.appendChild(canvas)

  const ctx = canvas.getContext('2d')
  if (!ctx) {
    canvas.remove()
    return () => {}
  }

  let W = 0
  let H = 0
  let raf = 0
  let t = 0
  let tmx = 0
  let tmy = 0
  let mx = 0
  let my = 0

  interface Particle {
    x: number
    y: number
    vx: number
    vy: number
    r: number
    a: number
  }
  let particles: Particle[] = []

  const ORBS = [
    { nx: 0.12, ny: 0.25, r: 280, c: '26,86,219', phase: 0, spd: 0.6 },
    { nx: 0.88, ny: 0.72, r: 200, c: '6,182,212', phase: 2.1, spd: 0.8 },
    { nx: 0.55, ny: 0.92, r: 220, c: '26,86,219', phase: 4.2, spd: 0.5 },
    { nx: 0.78, ny: 0.08, r: 160, c: '99,102,241', phase: 1.5, spd: 0.7 },
  ]

  function initParticles() {
    particles = []
    const count = Math.min(70, Math.floor((W * H) / 14000))
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.4,
        a: Math.random() * 0.35 + 0.08,
      })
    }
  }

  function resize() {
    W = canvas.width = hero!.offsetWidth
    H = canvas.height = hero!.offsetHeight
    mx = W / 2
    my = H / 2
    tmx = mx
    tmy = my
    initParticles()
  }

  function draw() {
    raf = requestAnimationFrame(draw)
    t += 0.006
    mx += (tmx - mx) * 0.05
    my += (tmy - my) * 0.05
    ctx!.clearRect(0, 0, W, H)

    // Animated gradient orbs
    for (const o of ORBS) {
      const ox = o.nx * W + Math.sin(t * o.spd + o.phase) * 70 + (mx - W / 2) * 0.025
      const oy = o.ny * H + Math.cos(t * o.spd * 0.7 + o.phase) * 45 + (my - H / 2) * 0.018
      const g = ctx!.createRadialGradient(ox, oy, 0, ox, oy, o.r)
      g.addColorStop(0, `rgba(${o.c},0.13)`)
      g.addColorStop(0.6, `rgba(${o.c},0.04)`)
      g.addColorStop(1, `rgba(${o.c},0)`)
      ctx!.beginPath()
      ctx!.arc(ox, oy, o.r, 0, Math.PI * 2)
      ctx!.fillStyle = g
      ctx!.fill()
    }

    // Particles, gently drawn towards the mouse
    for (const p of particles) {
      p.vx += (mx - p.x) * 0.000035
      p.vy += (my - p.y) * 0.000025
      p.vx *= 0.992
      p.vy *= 0.992
      p.x += p.vx
      p.y += p.vy
      if (p.x < 0) p.x = W
      if (p.x > W) p.x = 0
      if (p.y < 0) p.y = H
      if (p.y > H) p.y = 0
      ctx!.beginPath()
      ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx!.fillStyle = `rgba(148,163,184,${p.a})`
      ctx!.fill()
    }

    // Lines between nearby particles (at most 70 of them, so every pair is cheap)
    ctx!.lineWidth = 0.6
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const d = Math.sqrt(dx * dx + dy * dy)
        if (d < 110) {
          ctx!.strokeStyle = `rgba(26,86,219,${(1 - d / 110) * 0.18})`
          ctx!.beginPath()
          ctx!.moveTo(particles[i].x, particles[i].y)
          ctx!.lineTo(particles[j].x, particles[j].y)
          ctx!.stroke()
        }
      }
    }
  }

  const ro = new ResizeObserver(resize)
  ro.observe(hero)
  resize()

  // Only draw while the hero is actually on screen.
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (!raf) draw()
    } else {
      cancelAnimationFrame(raf)
      raf = 0
    }
  })
  io.observe(hero)

  const onMouse = (event: MouseEvent) => {
    const rect = hero.getBoundingClientRect()
    tmx = event.clientX - rect.left
    tmy = event.clientY - rect.top
  }
  hero.addEventListener('mousemove', onMouse)

  return () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    hero.removeEventListener('mousemove', onMouse)
    canvas.remove()
  }
}

// ─── 2. CURSOR SPOTLIGHT ─────────────────────────────────────────────────────
function initCursorSpotlight(): () => void {
  const overlay = document.createElement('div')
  overlay.id = 'cursor-spotlight'
  overlay.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2;transition:opacity 0.3s'
  document.body.appendChild(overlay)

  let ox = -2000
  let oy = -2000
  let tx = -2000
  let ty = -2000
  let raf = 0

  const tick = () => {
    ox += (tx - ox) * 0.16
    oy += (ty - oy) * 0.16
    overlay.style.background =
      `radial-gradient(700px circle at ${ox}px ${oy}px,` +
      'rgba(26,86,219,0.12) 0%,rgba(6,182,212,0.06) 35%,transparent 65%)'
    // Rest once the glow has caught up with the pointer.
    raf = Math.abs(tx - ox) > 0.5 || Math.abs(ty - oy) > 0.5 ? requestAnimationFrame(tick) : 0
  }

  const onMove = (event: MouseEvent) => {
    tx = event.clientX
    ty = event.clientY
    if (!raf) raf = requestAnimationFrame(tick)
  }
  window.addEventListener('mousemove', onMove)

  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('mousemove', onMove)
    overlay.remove()
  }
}

// ─── 3. HERO ENTRANCE ────────────────────────────────────────────────────────
function initHeroEntrance(): () => void {
  // A context records everything the timeline touches, so it can be put back.
  const context = gsap.context(() => {
    const tl = gsap.timeline({ delay: 0.15, defaults: { ease: 'power3.out' } })

    tl.from('.hero-greeting', { y: 28, opacity: 0, duration: 0.6 })
      .from('.hero-name', { y: 44, opacity: 0, duration: 0.85 }, '-=0.35')
      .from('.hero-title > span', { y: 20, opacity: 0, duration: 0.5, stagger: 0.12 }, '-=0.45')
      .from('.hero-sub', { y: 20, opacity: 0, duration: 0.6 }, '-=0.35')
      .from('.hero-badges', { y: 16, opacity: 0, duration: 0.5 }, '-=0.3')
      .from('.hero-actions', { y: 16, opacity: 0, duration: 0.5 }, '-=0.25')
      .from('.hero-photo-ring', { scale: 0.68, opacity: 0, duration: 1.1, ease: 'back.out(1.3)' }, '-=1.15')
      .from('.hero-chip', { scale: 0.5, opacity: 0, duration: 0.55, stagger: 0.18, ease: 'back.out(2)' }, '-=0.35')
  })

  return () => context.revert()
}

// ─── 4. SCROLL REVEAL ────────────────────────────────────────────────────────
interface Reveal {
  /** Where the element starts: offset, opacity, scale, tilt. */
  from: { x?: number; y?: number; opacity?: number; scale?: number; rotateX?: number; transformOrigin?: string }
  duration: number
  ease: string
  /** Percent down the screen at which it plays. */
  start: number
  /** Seconds to wait, by position in the list, for staggering. */
  delay?: (index: number) => number
  /** Play when this element reaches the line instead of the target itself. */
  trigger?: string
}

// What every "from" value settles to.
const AT_REST = { x: 0, y: 0, opacity: 1, scale: 1, rotateX: 0 }

function initScrollReveal(watcher: ScrollWatcher): () => void {
  const revealed: HTMLElement[] = []

  const reveal = (selector: string, options: Reveal) => {
    const trigger = options.trigger ? document.querySelector(options.trigger) : null
    gsap.utils.toArray<HTMLElement>(selector).forEach((target, index) => {
      revealed.push(target)
      // Hide it now (a write only, nothing is measured), animate it in later.
      gsap.set(target, options.from)
      watcher.watch(trigger ?? target, options.start, () => {
        gsap.to(target, {
          ...AT_REST,
          duration: options.duration,
          ease: options.ease,
          delay: options.delay?.(index) ?? 0,
        })
      })
    })
  }

  reveal('.section-header', { from: { y: 50, opacity: 0 }, duration: 0.9, ease: 'power3.out', start: 88 })

  // About
  reveal('.about-avatar', { from: { x: -70, opacity: 0 }, duration: 0.9, ease: 'power3.out', start: 85, trigger: '.about-grid' })
  reveal('.about-text p', { from: { y: 22, opacity: 0 }, duration: 0.65, ease: 'power2.out', start: 90, delay: (i) => i * 0.1 })
  reveal('.about-stats', { from: { y: 30, opacity: 0 }, duration: 0.7, ease: 'power2.out', start: 88 })

  // Skill tags pop in with a stagger; skill cards rise in row by row
  reveal('.tag-cloud .tag', { from: { scale: 0.4, opacity: 0 }, duration: 0.38, ease: 'back.out(2)', start: 95, delay: (i) => (i % 8) * 0.04 })
  reveal('.skill-card', { from: { y: 40, opacity: 0 }, duration: 0.6, ease: 'power2.out', start: 92, delay: (i) => (i % 3) * 0.08 })

  // Experience timeline slides in from the left
  reveal('.timeline-item', { from: { x: -65, opacity: 0 }, duration: 0.75, ease: 'power3.out', start: 90 })

  // Projects: 3D perspective entrance
  reveal('.project-card', {
    from: { y: 60, opacity: 0, rotateX: 12, scale: 0.96, transformOrigin: 'top center' },
    duration: 0.85,
    ease: 'power3.out',
    start: 88,
    delay: (i) => (i % 3) * 0.12,
  })

  // Recognition
  reveal('.linkedin-post-card', { from: { x: -65, opacity: 0 }, duration: 0.8, ease: 'power3.out', start: 85, trigger: '.recognition-grid' })
  reveal('.award-card', { from: { x: 65, opacity: 0 }, duration: 0.65, ease: 'power3.out', start: 90, delay: (i) => i * 0.12 })

  // Education
  reveal('.edu-card', { from: { y: 45, opacity: 0, scale: 0.96 }, duration: 0.8, ease: 'power3.out', start: 88, delay: (i) => i * 0.1 })

  // Contact cards
  reveal('.contact-card', { from: { y: 35, opacity: 0 }, duration: 0.55, ease: 'power2.out', start: 92, delay: (i) => i * 0.07 })

  return () => {
    gsap.killTweensOf(revealed)
    gsap.set(revealed, { clearProps: 'opacity,transform,transformOrigin' })
  }
}

// ─── 5. MOUSE PARALLAX on the hero's background glows ────────────────────────
function initParallax(): () => void {
  let tx1 = 0
  let ty1 = 0
  let tx2 = 0
  let ty2 = 0
  let cx1 = 0
  let cy1 = 0
  let cx2 = 0
  let cy2 = 0
  let raf = 0

  const hero = document.getElementById('hero')
  const glow1 = document.querySelector<HTMLElement>('.glow-1')
  const glow2 = document.querySelector<HTMLElement>('.glow-2')
  if (!hero) return () => {}

  const tick = () => {
    raf = requestAnimationFrame(tick)
    cx1 += (tx1 - cx1) * 0.055
    cy1 += (ty1 - cy1) * 0.055
    cx2 += (tx2 - cx2) * 0.035
    cy2 += (ty2 - cy2) * 0.035
    if (glow1) glow1.style.transform = `translate(${cx1}px,${cy1}px)`
    if (glow2) glow2.style.transform = `translate(${cx2}px,${cy2}px)`
  }

  const onMove = (event: MouseEvent) => {
    const dx = event.clientX - window.innerWidth / 2
    const dy = event.clientY - window.innerHeight / 2
    tx1 = dx * 0.038
    ty1 = dy * 0.028
    tx2 = dx * -0.025
    ty2 = dy * -0.018
  }
  window.addEventListener('mousemove', onMove)

  // Only run while the hero is actually on screen.
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (!raf) tick()
    } else {
      cancelAnimationFrame(raf)
      raf = 0
    }
  })
  io.observe(hero)

  return () => {
    cancelAnimationFrame(raf)
    io.disconnect()
    window.removeEventListener('mousemove', onMove)
    if (glow1) glow1.style.transform = ''
    if (glow2) glow2.style.transform = ''
  }
}

// ─── 6. STAT COUNTERS ────────────────────────────────────────────────────────
function initCounters(watcher: ScrollWatcher): () => void {
  const undo: Array<() => void> = []

  gsap.utils.toArray<HTMLElement>('.stat-num').forEach((el) => {
    const raw = el.textContent ?? ''
    const match = raw.match(/([\d.]+)/)
    if (!match) return

    const target = parseFloat(match[1])
    const isInt = Number.isInteger(target)
    const prefix = raw.slice(0, match.index)
    const suffix = raw.slice((match.index ?? 0) + match[1].length)
    const proxy = { v: 0 }
    let tween: gsap.core.Tween | undefined

    watcher.watch(el, 85, () => {
      tween = gsap.to(proxy, {
        v: target,
        duration: 2.2,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = prefix + (isInt ? Math.round(proxy.v) : proxy.v.toFixed(1)) + suffix
        },
      })
    })

    // On the way out, stop the count and put the real number back.
    undo.push(() => {
      tween?.kill()
      el.textContent = raw
    })
  })

  return () => undo.forEach((fn) => fn())
}

// ─── 7. SKILL PROFICIENCY BARS ───────────────────────────────────────────────
function initSkillBars(watcher: ScrollWatcher): () => void {
  const bars = gsap.utils.toArray<HTMLElement>('.skill-bar-fill')

  bars.forEach((el) => {
    const target = parseFloat(el.dataset.target ?? '0')
    if (!target) return
    watcher.watch(el, 90, () => gsap.to(el, { width: `${target}%`, duration: 1.1, ease: 'power2.out' }))
  })

  return () => {
    gsap.killTweensOf(bars)
    gsap.set(bars, { clearProps: 'width' })
  }
}

// ─── 8. FLOATING GEOMETRIC SHAPES in section backgrounds ─────────────────────
function initFloatingGeometrics(): () => void {
  const added: HTMLElement[] = []
  // [size, borderRadius, opacity, animDuration, delay]
  const defs = [
    [50, '50%', 0.07, 12, 0],
    [35, '4px', 0.06, 16, -5],
    [65, '50%', 0.05, 10, -3],
    [28, '0', 0.08, 14, -8],
    [45, '12px', 0.06, 18, -2],
    [55, '50%', 0.05, 11, -6],
  ] as const

  document.querySelectorAll<HTMLElement>('.section').forEach((section, sectionIndex) => {
    // Three shapes per section, cycling through the list.
    for (let i = 0; i < 3; i++) {
      const [size, radius, opacity, duration, delay] = defs[(sectionIndex * 3 + i) % defs.length]
      const el = document.createElement('div')
      el.className = 'geo-shape'
      el.style.cssText = [
        `width:${size}px`,
        `height:${size}px`,
        `border-radius:${radius}`,
        `border:1.5px solid rgba(26,86,219,${opacity})`,
        `left:${8 + Math.random() * 84}%`,
        `top:${5 + Math.random() * 85}%`,
        `--rot:${Math.round(Math.random() * 360)}deg`,
        `animation:geoFloat ${duration}s ease-in-out infinite`,
        `animation-delay:${delay}s`,
      ].join(';')
      section.appendChild(el)
      added.push(el)
    }
  })

  return () => added.forEach((el) => el.remove())
}
