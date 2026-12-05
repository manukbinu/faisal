import { useEffect, type RefObject } from 'react'

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1)

/**
 * Drives the "pile of cards" look in the Skills section.
 *
 * The pinning itself is plain CSS (`.stack-card` in index.css is sticky). This
 * hook only reports how many later cards have slid on top of each one, as the
 * CSS variable --stack-depth, so the cards underneath can shrink and dim.
 * A card that is half-way to landing counts as half a card.
 *
 * Where the CSS switches pinning off (short screens, reduced motion), every
 * depth stays at 0 and the cards sit in a normal list.
 */
export function useStackDepth(listRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const list = listRef.current
    if (!list) return

    const cards = Array.from(list.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement,
    )
    if (cards.length === 0) return

    let frame = 0

    const update = () => {
      frame = 0
      const pinning = getComputedStyle(cards[0]).position === 'sticky'

      // Read every position first, then write, so the browser lays out once.
      const landed = cards.map((card, index) => {
        if (!pinning || index === 0) return 0
        const restingTop = parseFloat(getComputedStyle(card).top) || 0
        const distance = card.getBoundingClientRect().top - restingTop
        return clamp01(1 - distance / cards[index - 1].offsetHeight)
      })

      let depth = 0
      for (let index = cards.length - 1; index >= 0; index--) {
        cards[index].style.setProperty('--stack-depth', depth.toFixed(3))
        depth += landed[index]
      }
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [listRef])
}
