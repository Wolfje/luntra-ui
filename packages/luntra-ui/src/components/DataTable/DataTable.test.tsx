import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { beforeEach, expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { screenIs } from '../../../test/screen'
import {
  DataTable,
  type DataTableColumn,
  type DataTableProps,
  type DataTableState,
} from '../../data-table'
import { DropdownMenuItem } from '../DropdownMenu/DropdownMenu'

interface Project {
  id: string
  name: string
  status: 'Live' | 'Draft'
  budget: number | null
  updated: string
}

const project = (
  id: string,
  name: string,
  status: Project['status'],
  budget: number | null,
  updated: string,
): Project => ({ id, name, status, budget, updated })

const projects = [
  project('a', 'Checkout', 'Live', 48000, '2026-12-28'),
  project('b', 'Audit log', 'Draft', 18200, '2026-12-21'),
  project('c', 'Billing', 'Live', null, '2026-12-23'),
  project('d', 'Dark mode', 'Draft', 9500, '2026-12-20'),
]

const columns: DataTableColumn<Project>[] = [
  { id: 'name', header: 'Project', value: ({ name }) => name, sort: 'text', filter: 'text' },
  { id: 'status', header: 'Status', value: ({ status }) => status, filter: 'options' },
  {
    id: 'budget',
    header: 'Budget',
    value: ({ budget }) => budget,
    format: (value) => `£${value}`,
    sort: 'number',
    filter: 'range',
    unit: '£',
    numeric: true,
  },
  {
    id: 'updated',
    header: 'Updated',
    value: ({ updated }) => updated,
    sort: 'date',
    numeric: true,
  },
]

const Projects = (props: Partial<DataTableProps<Project>>) => (
  <DataTable
    aria-label="Projects"
    columns={columns}
    rows={projects}
    getRowId={({ id }) => id}
    {...props}
  />
)

const Archivable = () => {
  const [rows, setRows] = useState(projects)
  const archive = (ids: string[]) => setRows(rows.filter(({ id }) => !ids.includes(id)))
  return (
    <Projects
      rows={rows}
      selectable
      selectionActions={(ids) => (
        <button type="button" onClick={() => archive(ids)}>
          Archive
        </button>
      )}
      rowActions={({ id }) => (
        <DropdownMenuItem onClick={() => archive([id])}>Archive</DropdownMenuItem>
      )}
    />
  )
}

const names = () => screen.queryAllByRole('rowheader').map(({ textContent }) => textContent)
const button = (name: string | RegExp) => screen.getByRole('button', { name })
const status = () => screen.getByRole('status').textContent
const column = (name: string) => screen.getByRole('columnheader', { name: new RegExp(name) })

beforeEach(() => screenIs('large'))

test('shows the rows as the app gives them, with formatted values', () => {
  render(<Projects />)
  expect(names()).toEqual(['Checkout', 'Audit log', 'Billing', 'Dark mode'])
  expect(screen.getByRole('table', { name: 'Projects' })).toBeTruthy()
  expect(screen.getByRole('cell', { name: '£48000' })).toBeTruthy()
  expect(status()).toBe('1 to 4 of 4')
})

test('sorts text one way, the other, and not at all', async () => {
  const user = userEvent.setup()
  render(<Projects />)
  await user.click(button('Project'))
  expect(names()).toEqual(['Audit log', 'Billing', 'Checkout', 'Dark mode'])
  expect(column('Project').getAttribute('aria-sort')).toBe('ascending')
  await user.click(button('Project'))
  expect(names()).toEqual(['Dark mode', 'Checkout', 'Billing', 'Audit log'])
  expect(column('Project').getAttribute('aria-sort')).toBe('descending')
  await user.click(button('Project'))
  expect(names()[0]).toBe('Checkout')
  expect(column('Project').getAttribute('aria-sort')).toBe('none')
})

test('sorts numbers and dates from the highest, with empty values last both ways', async () => {
  const user = userEvent.setup()
  render(<Projects />)
  await user.click(button('Budget'))
  expect(names()).toEqual(['Checkout', 'Audit log', 'Dark mode', 'Billing'])
  await user.click(button('Budget'))
  expect(names()).toEqual(['Dark mode', 'Audit log', 'Checkout', 'Billing'])
  await user.click(button('Updated'))
  expect(names()).toEqual(['Checkout', 'Billing', 'Audit log', 'Dark mode'])
})

test('only offers the sorting and filters that a column asks for', () => {
  render(<Projects />)
  expect(screen.queryByRole('button', { name: 'Status' })).toBeNull()
  expect(column('Status').hasAttribute('aria-sort')).toBe(false)
  expect(button('Filter by status')).toBeTruthy()
  expect(screen.queryByRole('button', { name: 'Filter by updated' })).toBeNull()
})

test('searches in the text columns', async () => {
  const user = userEvent.setup()
  render(<Projects />)
  await user.type(screen.getByRole('searchbox', { name: 'Search' }), 'bill')
  expect(names()).toEqual(['Billing'])
  await user.clear(screen.getByRole('searchbox'))
  await user.type(screen.getByRole('searchbox'), '48000')
  expect(names()).toEqual([])
  expect(screen.getByText('Nothing matches these filters')).toBeTruthy()
  await user.click(button('Clear filters'))
  expect(names()).toHaveLength(4)
  expect(document.activeElement).toBe(screen.getByRole('searchbox'))
})

test('filters by a choice, with how many rows have it', async () => {
  const user = userEvent.setup()
  render(<Projects />)
  await user.click(button('Filter by status'))
  const panel = screen.getByRole('dialog', { name: 'Filter by status' })
  expect(within(panel).getByText('Live').nextSibling?.textContent).toBe('2')
  await user.click(within(panel).getByRole('checkbox', { name: 'Draft' }))
  expect(names()).toEqual(['Audit log', 'Dark mode'])
  // The other choices stay, with their own count.
  expect(within(panel).getByText('Live').nextSibling?.textContent).toBe('2')
  await user.click(within(panel).getByRole('checkbox', { name: 'Live' }))
  expect(names()).toHaveLength(4)
  expect(screen.getByText('Draft, Live')).toBeTruthy()
  await user.click(within(panel).getByRole('button', { name: 'Clear' }))
  expect(screen.queryByText('Draft, Live')).toBeNull()
})

test('filters by a range, and says so in a chip that removes it', async () => {
  const user = userEvent.setup()
  render(<Projects />)
  await user.click(button('Filter by budget'))
  await user.type(screen.getByRole('spinbutton', { name: 'Lowest budget' }), '10000')
  expect(names()).toEqual(['Checkout', 'Audit log'])
  expect(screen.getByText('from £10000')).toBeTruthy()
  await user.type(screen.getByRole('spinbutton', { name: 'Highest budget' }), '20000')
  expect(names()).toEqual(['Audit log'])
  expect(screen.getByText('£10000 to £20000')).toBeTruthy()
  await user.keyboard('{Escape}')
  await user.click(button('Remove budget filter'))
  expect(names()).toHaveLength(4)
  expect(document.activeElement).toBe(screen.getByRole('searchbox'))
})

test('filters by text, and clears every filter at once', async () => {
  const user = userEvent.setup()
  render(<Projects />)
  await user.click(button('Filter by project'))
  await user.type(screen.getByRole('textbox', { name: 'Project contains' }), 'd')
  expect(names()).toEqual(['Audit log', 'Dark mode'])
  await user.keyboard('{Escape}')
  await user.click(button('Clear all'))
  expect(names()).toHaveLength(4)
})

test('divides the rows over pages, and goes back to the first when the rows change', async () => {
  const user = userEvent.setup()
  render(<Projects defaultState={{ pageSize: 3 }} />)
  expect(status()).toBe('1 to 3 of 4')
  expect(screen.getByRole('navigation', { name: 'Projects pages' })).toBeTruthy()
  await user.click(button('Next'))
  expect(names()).toEqual(['Dark mode'])
  expect(status()).toBe('4 to 4 of 4')
  await user.click(button('Project'))
  expect(status()).toBe('1 to 3 of 4')
  await user.selectOptions(screen.getByRole('combobox', { name: 'Rows per page' }), '10')
  expect(names()).toHaveLength(4)
  expect(screen.queryByRole('navigation')).toBeNull()
})

test('selects rows, a page and every row', async () => {
  const user = userEvent.setup()
  const onSelectedChange = vi.fn()
  render(<Projects selectable defaultState={{ pageSize: 2 }} onSelectedChange={onSelectedChange} />)
  await user.click(screen.getByRole('checkbox', { name: 'Select Checkout' }))
  expect(onSelectedChange).toHaveBeenLastCalledWith(['a'])
  expect(screen.getByRole('row', { selected: true }).textContent).toContain('Checkout')
  const page = screen.getByRole('checkbox', { name: 'Select all rows on this page' })
  expect(page.getAttribute('aria-checked')).toBe('mixed')
  await user.click(page)
  expect(onSelectedChange).toHaveBeenLastCalledWith(['a', 'b'])
  await user.click(button('Select all 4'))
  expect(onSelectedChange).toHaveBeenLastCalledWith(['a', 'b', 'c', 'd'])
  expect(screen.queryByRole('button', { name: /Select all/ })).toBeNull()
  await user.click(button('Clear selection'))
  expect(onSelectedChange).toHaveBeenLastCalledWith([])
  expect(document.activeElement).toBe(screen.getByRole('searchbox'))
})

test('acts on the selected rows, and on one row from its menu', async () => {
  const user = userEvent.setup()
  render(<Archivable />)
  await user.click(screen.getByRole('checkbox', { name: 'Select Audit log' }))
  await user.click(button('Archive'))
  expect(names()).toEqual(['Checkout', 'Billing', 'Dark mode'])
  // The bar goes away with the rows, and focus doesn't get lost.
  expect(document.activeElement).toBe(screen.getByRole('searchbox'))
  await user.click(button('Actions for Billing'))
  await user.click(await screen.findByRole('menuitem', { name: 'Archive' }))
  expect(names()).toEqual(['Checkout', 'Dark mode'])
  await waitFor(() => expect(document.activeElement).toBe(screen.getByRole('searchbox')))
})

test('hides columns, but never the one that names the row', async () => {
  const user = userEvent.setup()
  const onHiddenColumnsChange = vi.fn()
  render(<Projects onHiddenColumnsChange={onHiddenColumnsChange} />)
  await user.click(button('Columns'))
  const first = await screen.findByRole('menuitemcheckbox', { name: 'Project' })
  expect(first.getAttribute('aria-disabled')).toBe('true')
  await user.click(screen.getByRole('menuitemcheckbox', { name: 'Budget' }))
  expect(onHiddenColumnsChange).toHaveBeenLastCalledWith(['budget'])
  expect(screen.queryByText('£48000')).toBeNull()
  await user.click(screen.getByRole('menuitemcheckbox', { name: 'Budget' }))
  expect(screen.getByText('£48000')).toBeTruthy()
})

test('tells the app which rows to load from a server, and shows them as they come', async () => {
  const user = userEvent.setup()
  const onStateChange = vi.fn<(state: DataTableState) => void>()
  render(
    <Projects
      rows={projects.slice(0, 2)}
      rowCount={57}
      defaultState={{ pageSize: 2 }}
      onStateChange={onStateChange}
      selectable
    />,
  )
  expect(status()).toBe('1 to 2 of 57')
  await user.click(button('Next'))
  expect(onStateChange).toHaveBeenLastCalledWith(expect.objectContaining({ page: 2 }))
  expect(status()).toBe('3 to 4 of 57')
  await user.click(button('Project'))
  expect(onStateChange).toHaveBeenLastCalledWith({
    search: '',
    sort: { id: 'name', desc: false },
    filters: {},
    page: 1,
    pageSize: 2,
  })
  // The order is the server's work.
  expect(names()).toEqual(['Checkout', 'Audit log'])
  await user.click(screen.getByRole('checkbox', { name: 'Select Checkout' }))
  expect(screen.queryByRole('button', { name: /Select all/ })).toBeNull()
})

test('follows the state of the app', () => {
  const { rerender } = render(<Projects state={{ filters: { status: ['Live'] } }} />)
  expect(names()).toEqual(['Checkout', 'Billing'])
  rerender(<Projects state={{ filters: { status: ['Draft'] }, page: 9 }} />)
  expect(names()).toEqual(['Audit log', 'Dark mode'])
})

test('has a loading state, for the first rows and for the next', () => {
  const { rerender } = render(<Projects rows={[]} loading />)
  expect(screen.getByRole('table').getAttribute('aria-busy')).toBe('true')
  expect(status()).toBe('Loading')
  expect(names()).toEqual([])
  rerender(<Projects loading />)
  expect(names()).toHaveLength(4)
  rerender(<Projects />)
  expect(screen.getByRole('table').getAttribute('aria-busy')).toBe('false')
})

test('has an empty state of its own, or yours', () => {
  const { rerender } = render(<Projects rows={[]} />)
  expect(screen.getByText('Nothing here yet')).toBeTruthy()
  rerender(<Projects rows={[]} empty={<p>No projects yet</p>} />)
  expect(screen.getByText('No projects yet')).toBeTruthy()
  expect(screen.queryByRole('table')).toBeNull()
})

test('has its filters and orders behind buttons on small screens', async () => {
  screenIs('small')
  const user = userEvent.setup()
  render(<Projects />)
  expect(within(column('Project')).queryByRole('button')).toBeNull()
  await user.click(button('Filter'))
  const sheet = await screen.findByRole('dialog', { name: 'Filter' })
  await user.click(within(sheet).getByRole('checkbox', { name: 'Draft' }))
  await user.click(within(sheet).getByRole('button', { name: 'Show 2 results' }))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  expect(names()).toEqual(['Audit log', 'Dark mode'])
  await user.click(button('Sort'))
  await user.click(await screen.findByRole('menuitemradio', { name: 'Budget, lowest first' }))
  expect(names()).toEqual(['Dark mode', 'Audit log'])
})

test('takes words in another language', () => {
  render(<Projects labels={{ search: 'Zoeken', columns: 'Kolommen' }} />)
  expect(screen.getByRole('searchbox', { name: 'Zoeken' })).toBeTruthy()
  expect(button('Kolommen')).toBeTruthy()
})

test('has no accessibility violations', async () => {
  const user = userEvent.setup()
  render(
    <Projects
      selectable
      defaultSelected={['a']}
      rowActions={() => <DropdownMenuItem>Open</DropdownMenuItem>}
      defaultState={{ filters: { budget: { min: 1 } } }}
    />,
  )
  await user.click(button('Filter by status'))
  expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()
})

test('passes its stripes on to the table', () => {
  const { container } = render(<Projects striped />)
  expect(container.querySelector('[data-striped] > table')).toBe(screen.getByRole('table'))
})
