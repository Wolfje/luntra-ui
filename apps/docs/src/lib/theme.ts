import { useCallback, useSyncExternalStore } from 'react'

/**
 * Runs in the page's head, before anything shows, so that the page never flashes.
 * It follows the system until someone chooses, and then keeps that choice.
 */
export const themeScript = `(() => {
  const system = matchMedia('(prefers-color-scheme: dark)')
  const apply = () => {
    let choice = null
    try {
      choice = localStorage.getItem('theme')
    } catch {}
    const dark = choice ? choice === 'dark' : system.matches
    document.documentElement.classList.toggle('dark', dark)
  }
  apply()
  system.addEventListener('change', apply)
  addEventListener('storage', apply)
})()`

const watchTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ['class'] })
  return () => observer.disconnect()
}

/** Whether the page is dark, and a function that changes and remembers it. */
export const useTheme = () => {
  const isDark = useSyncExternalStore(
    watchTheme,
    () => document.documentElement.classList.contains('dark'),
    () => false,
  )
  const setDark = useCallback((dark: boolean) => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      // Storage can be turned off. The choice then lasts until the page reloads.
    }
  }, [])
  return [isDark, setDark] as const
}
