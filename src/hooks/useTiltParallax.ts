import { useEffect, type RefObject } from 'react'

// Tune the effect here.
const MAX_TILT_X = 3.5 // degrees, with the pointer at the top or bottom edge
const MAX_TILT_Y = 2.5 // degrees, with the pointer at the left or right edge
const MAX_LEAN = 4 // degrees a card leans back while the page scrolls fast
const LEAN_PER_SPEED = 2.2 // degrees of lean per pixel-per-millisecond of scroll speed
const DRIFT = 56 // pixels the background year travels as a card crosses the screen
const EASE = 0.14 // share of the remaining distance covered each frame

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

/**
 * 3D tilt and parallax for the Experience cards.
 *
 * Inside `scopeRef`, every `.tilt-zone` holds one `.tilt-card`. This hook only
 * writes numbers; the look is in index.css:
 *
 *   --tilt-x, --tilt-y   degrees the card is rotated. With a mouse the card
 *                        follows the pointer. On every device it also leans a
 *                        little while the page is scrolling, then settles flat,
 *                        so the text is sharp whenever the page is at rest.
 *   --drift              pixels the large year numeral lags behind its card
 *                        while scrolling (the parallax).
 *   --glare-x, --glare-y where the soft highlight sits under the pointer.
 *
 * Nothing runs for visitors who ask for reduced motion.
 */
export function useTiltParallax(scopeRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scope = scopeRef.current
    if (!scope || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const zones = Array.from(scope.querySelectorAll<HTMLElement>('.tilt-zone'))
    const cards = zones.map((zone) => zone.querySelector<HTMLElement>('.tilt-card') ?? zone)
    if (zones.length === 0) return

    // Where the pointer wants each card (target) and where it is now.
    const tilts = zones.map(() => ({ targetX: 0, targetY: 0, x: 0, y: 0 }))
    // Cards currently on screen. One that scrolls away is laid flat once, then left alone.
    const onScreen = zones.map(() => false)
    let lean = 0
    let leanTarget = 0
    let lastScrollY = window.scrollY
    let lastScrollTime = performance.now()
    let frame = 0

    const render = () => {
      frame = 0

      // Once scrolling stops, the lean dies away.
      leanTarget *= 0.86
      lean += (leanTarget - lean) * EASE
      let moving = Math.abs(lean) > 0.02 || Math.abs(leanTarget) > 0.02

      for (const tilt of tilts) {
        tilt.x += (tilt.targetX - tilt.x) * EASE
        tilt.y += (tilt.targetY - tilt.y) * EASE
        if (Math.abs(tilt.targetX - tilt.x) > 0.02 || Math.abs(tilt.targetY - tilt.y) > 0.02) {
          moving = true
        }
      }

      if (!moving) {
        // Land exactly on the targets, so a resting card is perfectly flat.
        lean = 0
        leanTarget = 0
        for (const tilt of tilts) {
          tilt.x = tilt.targetX
          tilt.y = tilt.targetY
        }
      }

      // Read every position first, then write.
      const viewport = window.innerHeight
      const rects = zones.map((zone) => zone.getBoundingClientRect())
      cards.forEach((card, index) => {
        const rect = rects[index]
        if (rect.bottom < -80 || rect.top > viewport + 80) {
          if (onScreen[index]) {
            onScreen[index] = false
            card.style.setProperty('--tilt-x', '0')
            card.style.setProperty('--tilt-y', '0')
          }
          return
        }
        onScreen[index] = true
        const centre = (rect.top + rect.height / 2) / viewport
        card.style.setProperty('--tilt-x', (tilts[index].x + lean).toFixed(2))
        card.style.setProperty('--tilt-y', tilts[index].y.toFixed(2))
        card.style.setProperty('--drift', `${((0.5 - centre) * DRIFT).toFixed(1)}px`)
      })

      if (moving) frame = requestAnimationFrame(render)
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }

    const onScroll = () => {
      const now = performance.now()
      const elapsed = Math.max(now - lastScrollTime, 8)
      const speed = (window.scrollY - lastScrollY) / elapsed
      lastScrollY = window.scrollY
      lastScrollTime = now
      leanTarget = clamp(speed * LEAN_PER_SPEED, -MAX_LEAN, MAX_LEAN)
      schedule()
    }

    // The pointer is tracked on the zone, which never moves, so a tilting card
    // cannot slip out from under the cursor and flicker.
    const removers: Array<() => void> = []
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      zones.forEach((zone, index) => {
        const onMove = (event: PointerEvent) => {
          if (event.pointerType === 'touch') return
          const rect = zone.getBoundingClientRect()
          const x = clamp((event.clientX - rect.left) / rect.width, 0, 1)
          const y = clamp((event.clientY - rect.top) / rect.height, 0, 1)
          // The card dips away from the viewer where the pointer is.
          tilts[index].targetX = (0.5 - y) * 2 * MAX_TILT_X
          tilts[index].targetY = (x - 0.5) * 2 * MAX_TILT_Y
          cards[index].style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`)
          cards[index].style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`)
          schedule()
        }
        const onLeave = () => {
          tilts[index].targetX = 0
          tilts[index].targetY = 0
          schedule()
        }
        zone.addEventListener('pointermove', onMove)
        zone.addEventListener('pointerleave', onLeave)
        removers.push(() => {
          zone.removeEventListener('pointermove', onMove)
          zone.removeEventListener('pointerleave', onLeave)
        })
      })
    }

    schedule()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', schedule)
      for (const remove of removers) remove()
    }
  }, [scopeRef])
}
