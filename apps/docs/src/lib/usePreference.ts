import { useCallback, useSyncExternalStore } from 'react'

const changed = 'luntra-preference'

/** Choices made while storage is turned off. They last until the page closes. */
const unsaved = new Map<string, string>()

const subscribe = (onChange: () => void) => {
  window.addEventListener(changed, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(changed, onChange)
    window.removeEventListener('storage', onChange)
  }
}

/** A choice that is remembered between pages and visits, and shared by every use on the page. */
export const usePreference = <Choice extends string>(
  name: string,
  choices: readonly Choice[],
  fallback: Choice,
) => {
  const key = `luntra-${name}`
  const stored = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return unsaved.get(key) ?? localStorage.getItem(key)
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
        unsaved.set(key, choice)
      }
      window.dispatchEvent(new Event(changed))
    },
    [key],
  )
  return [choices.find((choice) => choice === stored) ?? fallback, save] as const
}
