import { CopyButton } from '@wolfje/luntra-ui'
import { type ComponentProps, useRef } from 'react'

/** Code with a copy button. Works for highlighted code from MDX and for plain text. */
export const CodeBlock = ({ title, className = '', children, ...props }: ComponentProps<'pre'>) => {
  const code = useRef<HTMLPreElement>(null)

  return (
    <figure className="relative mt-4 overflow-hidden rounded-card border border-line bg-sunken">
      {title && (
        <figcaption className="border-line border-b px-4 py-2.5 pr-14 font-mono text-caption text-ink-muted">
          {title}
        </figcaption>
      )}
      <pre
        {...props}
        ref={code}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling area has to be reachable by keyboard
        tabIndex={0}
        className={`${className} max-h-120 overflow-auto p-4 pr-14 font-mono text-caption focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus`}
      >
        {children}
      </pre>
      <CopyButton
        value={() => code.current?.textContent ?? ''}
        size="sm"
        aria-label={title ? `Copy ${title}` : 'Copy code'}
        className="absolute top-1.5 right-0.5 bg-sunken"
      />
    </figure>
  )
}
