import { Link as RouterLink } from '@tanstack/react-router'
import {
  Alert,
  Link,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from 'luntra-ui'
import type { MDXComponents } from 'mdx/types'
import { themeScript } from '@/lib/theme'
import { CodeBlock } from './CodeBlock'
import { Command } from './Command'
import { ComponentList } from './ComponentList'
import { Example } from './Example'
import { Install } from './Install'
import { InstallChoices } from './InstallChoices'
import { Do, Dont, Rule } from './Rules'
import { Screen } from './Screen'
import * as tokenParts from './Tokens'

export const mdxComponents: MDXComponents = {
  // Every page has its own title. The package's changelog, which the Changelog page includes, brings another.
  h1: () => null,
  h2: (props) => <h2 {...props} className="mt-12 scroll-mt-20 text-heading" />,
  h3: (props) => <h3 {...props} className="mt-8 scroll-mt-20 font-semibold text-body" />,
  p: (props) => <p {...props} className="mt-4 text-body" />,
  ul: (props) => <ul {...props} className="mt-4 grid list-disc gap-2 pl-5 text-body" />,
  ol: (props) => <ol {...props} className="mt-4 grid list-decimal gap-2 pl-5 text-body" />,
  a: ({ href = '', ...props }) =>
    href.startsWith('/') ? (
      <Link {...props} render={<RouterLink to={href} />} />
    ) : (
      <Link {...props} href={href} external={!href.startsWith('#')} />
    ),
  blockquote: ({ children }) => <Alert className="mt-4 text-body [&_p]:mt-0">{children}</Alert>,
  code: (props) => (
    <code
      {...props}
      className="rounded-tag bg-sunken px-1 py-0.5 font-mono text-[0.9em] in-[pre]:bg-transparent in-[pre]:p-0 in-[pre]:text-[1em]"
    />
  ),
  table: (props) => <Table {...props} mobile="scroll" className="mt-4" />,
  thead: TableHeader,
  tbody: TableBody,
  tr: TableRow,
  th: TableHead,
  td: (props) => <TableCell {...props} className="align-top" />,
  pre: CodeBlock,
  Command,
  ComponentList,
  Do,
  Dont,
  Example,
  DataAttributes: ({ children }) => children,
  Install,
  InstallChoices,
  Rule,
  Screen,
  SetupFiles: ({ children }) => children,
  SetupLibraries: ({ libraries }) => <Command action="add">{libraries}</Command>,
  SetupTheme: ({ children }) => children,
  ThemeScript: () => <CodeBlock>{`<script>\n${themeScript}\n</script>`}</CodeBlock>,
  ...tokenParts,
}
