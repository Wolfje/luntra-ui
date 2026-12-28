import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Names from theme.css. Without them, tailwind-merge takes `text-ui` for a colour and drops it.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['ui'],
      radius: ['control'],
      ease: ['settle'],
    },
  },
})

/** Joins class names. When two set the same thing, the later one wins. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
