import type { ComponentProps, ReactNode } from 'react'

export function Table(props: ComponentProps<'table'>) {
  return (
    <div
      // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling area has to be reachable by keyboard
      tabIndex={0}
      className="mt-4 overflow-x-auto rounded-card border border-line focus-visible:outline-2 focus-visible:outline-focus"
    >
      <table {...props} className="w-full text-left text-ui" />
    </div>
  )
}

export function HeaderCell(props: ComponentProps<'th'>) {
  return <th {...props} className="bg-sunken px-4 py-2.5 font-medium text-ink-muted" />
}

export function Cell(props: ComponentProps<'td'>) {
  return <td {...props} className="border-line border-t px-4 py-2.5 align-top font-normal" />
}

/** A table of tokens. Each row has its cells by the name of their column. */
export function TokenTable({
  rows,
}: {
  rows: { key: string; cells: Record<string, ReactNode> }[]
}) {
  const columns = Object.keys(rows[0]?.cells ?? {})
  return (
    <Table>
      <thead>
        <tr>
          {columns.map((column) => (
            <HeaderCell key={column}>{column}</HeaderCell>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ key, cells }) => (
          <tr key={key}>
            {columns.map((column) => (
              <Cell key={column}>{cells[column]}</Cell>
            ))}
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
