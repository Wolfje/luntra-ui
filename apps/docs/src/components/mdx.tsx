import { Link } from '@tanstack/react-router'
import type { MDXComponents } from 'mdx/types'
import { Children, type ReactNode } from 'react'
import { CodeBlock } from './CodeBlock'
import { Command } from './Command'
import { Install } from './Install'

/** The MDX build fills in the children: the running example, then its code. */
function Example({ children }: { name: string; children?: ReactNode }) {
  const [preview, code] = Children.toArray(children)
  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center justify-center gap-3 rounded-card border border-line p-8 max-md:p-5">
        {preview}
      </div>
      {code}
    </div>
  )
}

export const mdxComponents: MDXComponents = {
  h2: (props) => <h2 {...props} className="mt-12 scroll-mt-20 text-heading" />,
  h3: (props) => <h3 {...props} className="mt-8 scroll-mt-20 font-semibold text-body" />,
  p: (props) => <p {...props} className="mt-4 text-body" />,
  ul: (props) => <ul {...props} className="mt-4 grid list-disc gap-2 pl-5 text-body" />,
  ol: (props) => <ol {...props} className="mt-4 grid list-decimal gap-2 pl-5 text-body" />,
  a: ({ href = '', ...props }) => {
    const className =
      'rounded-tag text-primary-ink underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'
    return href.startsWith('/') ? (
      <Link {...props} to={href} className={className} />
    ) : (
      <a {...props} href={href} className={className} />
    )
  },
  code: (props) => (
    <code
      {...props}
      className="rounded-tag bg-sunken px-1 py-0.5 font-mono text-[0.9em] in-[pre]:bg-transparent in-[pre]:p-0 in-[pre]:text-[1em]"
    />
  ),
  table: (props) => (
    <div
      // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling area has to be reachable by keyboard
      tabIndex={0}
      className="mt-4 overflow-x-auto rounded-card border border-line focus-visible:outline-2 focus-visible:outline-focus"
    >
      <table {...props} className="w-full text-left text-ui" />
    </div>
  ),
  th: (props) => <th {...props} className="bg-sunken px-4 py-2.5 font-medium text-ink-muted" />,
  td: (props) => (
    <td {...props} className="border-line border-t px-4 py-2.5 align-top font-normal" />
  ),
  pre: CodeBlock,
  Command,
  Example,
  Install,
}
