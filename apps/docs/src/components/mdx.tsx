import type { MDXComponents } from 'mdx/types'
import { Children, type ComponentProps, type ReactNode } from 'react'

function CodeBlock({ className = '', ...props }: ComponentProps<'pre'>) {
  return (
    <pre
      {...props}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling area has to be reachable by keyboard
      tabIndex={0}
      className={`${className} mt-4 overflow-x-auto rounded-card border border-line bg-sunken p-4 text-caption focus-visible:outline-2 focus-visible:outline-focus`}
    />
  )
}

/** The MDX build fills in the children: the running example, then its code. */
function Example({ children }: { name: string; children?: ReactNode }) {
  const [preview, code] = Children.toArray(children)
  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center justify-center gap-3 rounded-card border border-line p-8">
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
  pre: CodeBlock,
  Example,
}
