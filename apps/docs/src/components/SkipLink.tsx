import { buttonVariants } from '@wolfje/luntra-ui'

/** The first stop for the keyboard. It jumps past the navigation to `<main id="content">`. */
export function SkipLink() {
  return (
    <a
      href="#content"
      className={buttonVariants({
        className: 'fixed top-2 left-2 z-50 not-focus:sr-only',
      })}
    >
      Skip to content
    </a>
  )
}
