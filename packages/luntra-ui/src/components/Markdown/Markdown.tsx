'use client'

import { Check } from 'lucide-react'
import { type ComponentProps, type JSX, useMemo } from 'react'
import ReactMarkdown, { type Components, type ExtraProps, type Options } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { cn } from '../../lib/cn.js'
import { Link } from '../Link/Link.js'
import { Table } from '../Table/Table.js'

export interface MarkdownLabels {
  /** What screen readers say for a ticked task, and for one that isn't. */
  done: string
  toDo: string
}

export interface MarkdownProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The text. HTML in it shows as text, and never runs. */
  children: string
  /** The level of a `#` heading, to fit the headings of the page around it. */
  level?: 1 | 2 | 3 | 4
  /** Your own component for an element, such as `a` for the link of your router. */
  components?: Components
  /** Your own plugins, for more than headings, lists, tables, quotes and code. */
  remarkPlugins?: Options['remarkPlugins']
  rehypePlugins?: Options['rehypePlugins']
  /** Its words in another language. */
  labels?: Partial<MarkdownLabels>
}

type Props<Tag extends keyof JSX.IntrinsicElements> = JSX.IntrinsicElements[Tag] & ExtraProps

const headingClasses = {
  1: 'text-title',
  2: 'text-heading not-first:mt-7',
  3: 'font-semibold text-ui',
}

/** A heading that looks like its number in the text, at a level that fits the page. */
const heading = (size: number, level: number) => {
  const Heading = `h${Math.min(6, level + size - 1)}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  return ({ node: _, className, ...props }: Props<'h1'>) => (
    <Heading {...props} className={cn(headingClasses[Math.min(3, size) as 1 | 2 | 3], className)} />
  )
}

const elements = (level: number, { done, toDo }: MarkdownLabels): Components => ({
  h1: heading(1, level),
  h2: heading(2, level),
  h3: heading(3, level),
  h4: heading(4, level),
  h5: heading(5, level),
  h6: heading(6, level),
  a: ({ node: _, ...props }) => <Link {...props} />,
  ul: ({ node: _, className, ...props }) => (
    <ul {...props} className={cn('list-disc pl-5', className)} />
  ),
  ol: ({ node: _, className, ...props }) => (
    <ol {...props} className={cn('list-decimal pl-5', className)} />
  ),
  li: ({ node: _, className, ...props }) => {
    const isTask = className?.includes('task-list-item')
    return (
      <li
        {...props}
        className={cn(
          'not-first:mt-1.5 [&>:is(ul,ol)]:mt-1.5 [&>p]:not-first:mt-3',
          isTask && 'relative -ml-5 list-none pl-7.5',
        )}
      />
    )
  },
  // Only a task has an input. People tick it in the text, so here it is a picture.
  input: ({ checked }) => (
    <span
      role="img"
      aria-label={checked ? done : toDo}
      className={cn(
        'absolute top-0.5 left-0 grid size-5 place-content-center rounded-[5px] border border-line-strong bg-surface [li>p>&]:relative [li>p>&]:mr-2.5 [li>p>&]:-ml-7.5 [li>p>&]:inline-grid',
        checked && 'border-primary-edge bg-primary text-on-primary',
      )}
    >
      {checked && <Check aria-hidden="true" className="size-4 stroke-3" />}
    </span>
  ),
  blockquote: ({ node: _, className, ...props }) => (
    <blockquote
      {...props}
      className={cn(
        'border-primary-edge border-l-2 pl-4 text-ink-muted *:not-first:mt-3',
        className,
      )}
    />
  ),
  hr: ({ node: _, className, ...props }) => (
    <hr {...props} className={cn('border-line', className)} />
  ),
  code: ({ node: _, className, ...props }) => (
    <code
      {...props}
      className={cn(
        'rounded-tag bg-sunken px-1 font-mono text-[0.9em] in-[pre]:bg-transparent in-[pre]:p-0',
        className,
      )}
    />
  ),
  pre: ({ node: _, className, ...props }) => (
    <pre
      {...props}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: long lines scroll, so the keyboard has to reach it
      tabIndex={0}
      className={cn(
        'overflow-x-auto rounded-control border border-line bg-sunken p-4 focus-visible:outline-2 focus-visible:outline-focus',
        className,
      )}
    />
  ),
  table: ({ node: _, ref: __, className, ...props }) => (
    <Table
      {...props}
      mobile="scroll"
      className={cn(
        'rounded-none border-0 [&_:is(th,td)]:border-line [&_:is(th,td)]:border-b [&_:is(th,td)]:py-2 [&_:is(th,td)]:pr-4 [&_th]:font-medium [&_th]:text-ink-muted',
        className,
      )}
    />
  ),
  img: ({ node: _, alt = '', className, ...props }) => (
    <img {...props} alt={alt} className={cn('max-w-full rounded-control', className)} />
  ),
})

const englishLabels: MarkdownLabels = { done: 'Done', toDo: 'To do' }

/** Shows text that was written in Markdown, such as a comment or release notes. */
export const Markdown = ({
  children,
  level = 1,
  components,
  remarkPlugins,
  rehypePlugins,
  labels,
  className,
  ...props
}: MarkdownProps) => {
  const { done, toDo } = { ...englishLabels, ...labels }
  // The same components each time, or React would build the text again on every render.
  const own = useMemo(() => elements(level, { done, toDo }), [level, done, toDo])
  return (
    <div
      {...props}
      className={cn(
        'wrap-anywhere font-normal text-ink text-ui leading-6 *:not-first:mt-4',
        className,
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm, ...(remarkPlugins ?? [])]}
        rehypePlugins={rehypePlugins ?? null}
        components={{ ...own, ...components }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
