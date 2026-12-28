import type { ComponentProps } from 'react'

export const Table = (props: ComponentProps<'table'>) => (
  <div
    // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling area has to be reachable by keyboard
    tabIndex={0}
    className="mt-4 overflow-x-auto rounded-card border border-line focus-visible:outline-2 focus-visible:outline-focus"
  >
    <table {...props} className="w-full text-left text-ui" />
  </div>
)

export const HeaderCell = (props: ComponentProps<'th'>) => (
  <th {...props} className="bg-sunken px-4 py-2.5 font-medium text-ink-muted" />
)

export const Cell = (props: ComponentProps<'td'>) => (
  <td {...props} className="border-line border-t px-4 py-2.5 align-top font-normal" />
)
