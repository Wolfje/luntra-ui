import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Names from the Luntra theme. Without them, tailwind-merge takes `text-ui` for a colour and drops it.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'title', 'heading', 'body', 'ui', 'caption'],
      radius: ['tag', 'control', 'card', 'dialog'],
      ease: ['settle'],
      spacing: ['sidebar', 'rail', 'drawer'],
      blur: ['scrim'],
      shadow: ['raised', 'overlay'],
      'inset-shadow': ['sidebar'],
    },
  },
})

/** Joins class names. When two set the same thing, the later one wins. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
