import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Names from the Luntra theme. Without them, tailwind-merge takes `text-ui` for a colour and drops it.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'title', 'heading', 'body', 'ui', 'caption'],
      radius: ['tag', 'control', 'card', 'dialog'],
      ease: ['settle'],
      animate: ['indeterminate'],
      spacing: ['sidebar', 'rail', 'drawer'],
      blur: ['scrim'],
      shadow: ['raised', 'overlay'],
      'inset-shadow': ['sidebar'],
    },
  },
})

/** Joins class names. When two set the same thing, the later one wins. */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

type ClassName<State> = string | ((state: State) => string | undefined) | undefined

/**
 * Adds an app's `className` to a component's own classes. Base UI also accepts a function
 * there, which is passed on only when the app uses one: Server Components can't send functions.
 */
export const withClassName = <State>(own: string, className: ClassName<State>) =>
  typeof className === 'function' ? (state: State) => cn(own, className(state)) : cn(own, className)
