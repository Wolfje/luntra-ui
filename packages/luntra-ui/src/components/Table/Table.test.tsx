import { act, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  type TableProps,
  TableRow,
} from './Table'

const Projects = (props: TableProps) => (
  <Table {...props}>
    <TableCaption>Projects</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>Project</TableHead>
        <TableHead numeric>Files</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow selected>
        <TableHead scope="row">Checkout</TableHead>
        <TableCell numeric>14</TableCell>
      </TableRow>
      <TableRow selected={false}>
        <TableHead scope="row">Search</TableHead>
        <TableCell numeric>3</TableCell>
      </TableRow>
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell>Total</TableCell>
        <TableCell numeric>17</TableCell>
      </TableRow>
    </TableFooter>
  </Table>
)

afterEach(() => vi.unstubAllGlobals())

test('is a table with named columns and a marked row', async () => {
  const { container } = render(<Projects />)
  expect(screen.getByRole('table', { name: 'Projects' })).toBeTruthy()
  expect(screen.getByRole('columnheader', { name: 'Files' }).className).toContain('text-right')
  const row = screen.getByRole('row', { name: 'Checkout 14' })
  expect(row.getAttribute('aria-selected')).toBe('true')
  expect(screen.getByRole('row', { name: 'Total 17' }).hasAttribute('aria-selected')).toBe(false)
  expect(await axe(container)).toHaveNoViolations()
})

test('stacks its rows on small screens, unless it scrolls', () => {
  const { container, rerender } = render(<Projects />)
  expect(container.querySelector('[data-stacked]')).toBeTruthy()
  rerender(<Projects mobile="scroll" />)
  expect(container.querySelector('[data-stacked]')).toBeNull()
})

test('is striped only when asked', async () => {
  const { container, rerender } = render(<Projects />)
  expect(container.querySelector('[data-striped]')).toBeNull()
  rerender(<Projects striped />)
  expect(container.querySelector('[data-striped] > table > tbody > tr')).toBeTruthy()
  expect(await axe(container)).toHaveNoViolations()
})

test('takes focus only when there is something to scroll', () => {
  let measure = () => {}
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: () => void) {
        measure = callback
      }
      observe() {}
      disconnect() {}
    },
  )
  const { container } = render(<Projects mobile="scroll" />)
  const box = container.firstElementChild as HTMLElement
  act(measure)
  expect(box.hasAttribute('tabindex')).toBe(false)
  Object.defineProperty(box, 'scrollWidth', { value: 900 })
  act(measure)
  expect(box.tabIndex).toBe(0)
})
