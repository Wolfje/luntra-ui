import { Link } from '@tanstack/react-router'
import type { MDXComponents } from 'mdx/types'
import { linkClasses } from '@/lib/linkClasses'
import { themeScript } from '@/lib/theme'
import { CodeBlock } from './CodeBlock'
import { Command } from './Command'
import { Example } from './Example'
import { Install } from './Install'
import { Cell, HeaderCell, Table } from './Table'
import * as tokenParts from './Tokens'

export const mdxComponents: MDXComponents = {
  h2: (props) => <h2 {...props} className="mt-12 scroll-mt-20 text-heading" />,
  h3: (props) => <h3 {...props} className="mt-8 scroll-mt-20 font-semibold text-body" />,
  p: (props) => <p {...props} className="mt-4 text-body" />,
  ul: (props) => <ul {...props} className="mt-4 grid list-disc gap-2 pl-5 text-body" />,
  ol: (props) => <ol {...props} className="mt-4 grid list-decimal gap-2 pl-5 text-body" />,
  a: ({ href = '', ...props }) => {
    return href.startsWith('/') ? (
      <Link {...props} to={href} className={linkClasses} />
    ) : (
      <a {...props} href={href} className={linkClasses} />
    )
  },
  code: (props) => (
    <code
      {...props}
      className="rounded-tag bg-sunken px-1 py-0.5 font-mono text-[0.9em] in-[pre]:bg-transparent in-[pre]:p-0 in-[pre]:text-[1em]"
    />
  ),
  table: Table,
  th: HeaderCell,
  td: Cell,
  pre: CodeBlock,
  Command,
  Example,
  DataAttributes: ({ children }) => children,
  Install,
  ThemeFile: ({ children }) => children,
  ThemeScript: () => <CodeBlock>{`<script>\n${themeScript}\n</script>`}</CodeBlock>,
  ...tokenParts,
}
