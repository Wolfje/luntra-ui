import { useCallback, useSyncExternalStore } from 'react'

const changed = 'luntra-preference'

function subscribe(onChange: () => void) {
  window.addEventListener(changed, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(changed, onChange)
    window.removeEventListener('storage', onChange)
  }
}

/** A choice that is remembered between pages and visits, and shared by every use on the page. */
export function usePreference<Choice extends string>(
  name: string,
  choices: readonly Choice[],
  fallback: Choice,
) {
  const key = `luntra-${name}`
  const stored = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return localStorage.getItem(key)
      } catch {
        return null
      }
    },
    () => null,
  )
  const save = useCallback(
    (choice: Choice) => {
      try {
        localStorage.setItem(key, choice)
      } catch {
        // Storage can be turned off. The choice is then not remembered.
      }
      window.dispatchEvent(new Event(changed))
    },
    [key],
  )
  return [choices.find((choice) => choice === stored) ?? fallback, save] as const
}
