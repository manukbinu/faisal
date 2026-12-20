export const SEEN_KEY = 'intro-seen'

/**
 * The intro plays once per browser tab. It is left out for visitors who ask for
 * reduced motion and for links to a section (#contact). Add ?intro to the
 * address to play it again.
 */
export function shouldPlayIntro(): boolean {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (new URLSearchParams(window.location.search).has('intro')) return true
  if (window.location.hash) return false
  try {
    return !sessionStorage.getItem(SEEN_KEY)
  } catch {
    return true
  }
}
