import gsap from 'gsap'
import { useCallback, useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile.ts'
import { cx } from '../lib/cx.ts'
import { Icon } from './Icon.tsx'

const { nodes, tour } = profile.journey

// The map is drawn on a canvas this big, with the career's starting node in the middle.
const CANVAS = { width: 3000, height: 2000 }
const CENTRE = { x: CANVAS.width / 2, y: CANVAS.height / 2 }

const linkedNodes = nodes.filter((node) => node.id !== 'origin')

// The area the nodes cover, with room for the cards themselves (they are about 250 wide).
const MAP = {
  width: Math.max(...nodes.map((node) => node.x)) - Math.min(...nodes.map((node) => node.x)) + 320,
  height: Math.max(...nodes.map((node) => node.y)) - Math.min(...nodes.map((node) => node.y)) + 300,
}

interface JourneyProps {
  open: boolean
  onClose: () => void
}

/**
 * "Explore My Journey": the career as a zoomable map. A camera flies from node
 * to node along the tour in the content file. Arrow keys, the dots, the arrow
 * buttons or a click on any node move it; Esc closes it.
 */
export function Journey({ open, onClose }: JourneyProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [index, setIndex] = useState(0)

  const stop = tour[index]
  const activeNode = stop.node ?? ''
  const last = tour.length - 1

  /** Moves the camera so a tour stop sits in the middle of the screen. */
  const flyTo = useCallback((stopIndex: number, duration = 1.5) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const target = tour[stopIndex]
    const node = target.node ? nodes.find((entry) => entry.id === target.node) : undefined
    const x = node ? node.x : (target.x ?? CENTRE.x)
    const y = node ? node.y : (target.y ?? CENTRE.y)
    const { innerWidth: vw, innerHeight: vh } = window

    let scale = target.scale
    if (vw < 800) {
      // On narrow screens zoom out, so a whole node still fits.
      scale = Math.max(scale * (vw / 800), 0.25)
    } else if (!node) {
      // An overview stop: zoom out as far as it takes to show the whole map
      // between the caption at the top and the controls at the bottom.
      scale = Math.min(scale, vw / MAP.width, (vh - 170) / MAP.height)
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.to(canvas, {
      x: vw / 2 - x * scale,
      y: vh / 2 - y * scale,
      scale,
      duration: reduced ? 0 : duration,
      ease: 'power3.inOut',
      overwrite: true,
    })
  }, [])

  const goTo = useCallback(
    (stopIndex: number) => {
      const next = Math.min(Math.max(stopIndex, 0), last)
      setIndex(next)
      flyTo(next)
    },
    [flyTo, last],
  )

  const close = useCallback(() => {
    setIndex(0)
    onClose()
  }, [onClose])

  // Opening: lock the page behind, start zoomed out on the whole map, then dive in.
  useEffect(() => {
    if (!open) return
    const canvas = canvasRef.current
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null

    document.body.classList.add('journey-lock')
    if (canvas) {
      gsap.set(canvas, {
        x: window.innerWidth / 2 - CENTRE.x * 0.3,
        y: window.innerHeight / 2 - CENTRE.y * 0.3,
        scale: 0.3,
      })
    }
    // A moment later, once the overlay has started to fade in (it cannot take
    // focus while it is still hidden), dive in and move focus into it.
    const dive = window.setTimeout(() => {
      flyTo(0)
      closeRef.current?.focus()
    }, 60)

    return () => {
      window.clearTimeout(dive)
      document.body.classList.remove('journey-lock')
      opener?.focus()
    }
  }, [open, flyTo])

  // Keyboard, and keeping the current stop centred when the window changes size.
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goTo(index - 1)
        return
      }
      // Enter and Space step forward, unless a button has focus and should act itself.
      const onButton = event.target instanceof HTMLButtonElement
      if (event.key === 'ArrowRight' || (!onButton && (event.key === ' ' || event.key === 'Enter'))) {
        event.preventDefault()
        goTo(index + 1)
      }
    }
    const onResize = () => flyTo(index, 0.2)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open, index, goTo, flyTo, close])

  return (
    <div
      className={cx('journey-overlay', open && 'open')}
      // A div rather than <dialog>: the overlay fades in and out with CSS, and the
      // page behind is made inert in App.tsx while it is open.
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
      role="dialog"
      aria-modal="true"
      aria-label="Career journey map"
      inert={!open}
    >
      <div className="journey-stage">
        <div className="journey-canvas" ref={canvasRef}>
          {/* Connector lines from the centre to every node */}
          <svg
            className="journey-links"
            viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {linkedNodes.map((node) => (
              <line
                key={node.id}
                x1={CENTRE.x}
                y1={CENTRE.y}
                x2={node.x}
                y2={node.y}
                className={activeNode === node.id ? 'lit' : undefined}
              />
            ))}
          </svg>

          {nodes.map((node) => (
            <button
              key={node.id}
              type="button"
              className={cx('jnode', `jnode-${node.kind}`, activeNode === node.id && 'active')}
              style={{ left: node.x, top: node.y }}
              onClick={() => goTo(tour.findIndex((entry) => entry.node === node.id))}
            >
              <span className="jnode-tag">{node.tag}</span>
              <span className="jnode-icon">
                <Icon name={node.icon} />
              </span>
              <span className="jnode-title">{node.title}</span>
              <span className="jnode-sub">{node.sub}</span>
              {node.items.length > 0 && (
                <span className="jnode-list">
                  {node.items.map((item) => (
                    <span key={item} className="jnode-item">
                      {item}
                    </span>
                  ))}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        ref={closeRef}
        className="journey-close"
        onClick={close}
        aria-label="Close journey"
      >
        <Icon name="xmark" />
      </button>

      <div className="journey-caption" aria-live="polite">
        <span className="jc-code">{stop.code}</span>
        <span className="jc-text">{stop.caption}</span>
      </div>

      <div className="journey-nav">
        <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous">
          <Icon name="arrow-left" />
        </button>
        <div className="journey-dots">
          {tour.map((entry, stopIndex) => (
            <button
              key={entry.code}
              type="button"
              className={cx('journey-dot', stopIndex === index && 'on')}
              onClick={() => goTo(stopIndex)}
              aria-label={`Go to step ${stopIndex + 1} of ${tour.length}`}
              aria-current={stopIndex === index ? 'step' : undefined}
            />
          ))}
        </div>
        <button type="button" onClick={() => goTo(index + 1)} disabled={index === last} aria-label="Next">
          <Icon name="arrow-right" />
        </button>
      </div>

      <div className="journey-hint">
        <Icon name="arrows-left-right" /> Use arrows &middot; click any node &middot; Esc to exit
      </div>
    </div>
  )
}
