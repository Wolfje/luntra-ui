import { Button } from '@wolfje/luntra-ui'
import { Check, Copy } from 'lucide-react'
import { type ComponentProps, useEffect, useRef, useState } from 'react'

/** Code with a copy button. Works for highlighted code from MDX and for plain text. */
export const CodeBlock = ({ title, className = '', children, ...props }: ComponentProps<'pre'>) => {
  const code = useRef<HTMLPreElement>(null)
  const [result, setResult] = useState<'Copied' | 'Copying failed'>()

  useEffect(() => {
    if (!result) return
    const timer = setTimeout(() => setResult(undefined), 2000)
    return () => clearTimeout(timer)
  }, [result])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code.current?.textContent ?? '')
      setResult('Copied')
    } catch {
      setResult('Copying failed')
    }
  }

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
      <Button
        variant="ghost"
        size="icon"
        aria-label={title ? `Copy ${title}` : 'Copy code'}
        onClick={copy}
        className="absolute top-1 right-1 size-9 bg-sunken max-md:size-11"
      >
        {result === 'Copied' ? <Check aria-hidden /> : <Copy aria-hidden />}
      </Button>
      <span role="status" className="sr-only">
        {result}
      </span>
    </figure>
  )
}
