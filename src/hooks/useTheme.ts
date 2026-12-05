import { useState } from 'react'

export type Theme = 'light' | 'dark'

// Must match --canvas in src/index.css, for the browser's toolbar colour.
const THEME_COLOR: Record<Theme, string> = { light: '#f7f9fc', dark: '#0a1322' }

function readTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // Storage can be blocked; the theme still applies for this visit.
  }
}

/**
 * The theme lives on <html data-theme>. The inline script in index.html sets it
 * before first paint; this hook reads it and switches it.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme)

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    setTheme(next)
  }

  return { theme, toggle }
}
