'use client'

import { useSyncExternalStore } from 'react'

/** Tailwind's `max-md`. */
const smallScreen = '(width < 48rem)'

const watchScreen = (onChange: () => void) => {
  const query = window.matchMedia(smallScreen)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/**
 * Whether the screen is small, for what CSS can't do. It is false until the browser knows,
 * so hide what doesn't belong on small screens with `max-md:hidden` as well.
 */
export const useSmallScreen = () =>
  useSyncExternalStore(
    watchScreen,
    () => window.matchMedia(smallScreen).matches,
    () => false,
  )
