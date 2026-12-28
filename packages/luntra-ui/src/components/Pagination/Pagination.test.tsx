import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { Pagination } from './Pagination'

/** The page numbers as they look, with a gap as `…`. */
const shown = (page: number, total: number) => {
  const { container, unmount } = render(<Pagination page={page} total={total} />)
  const items = [...container.querySelectorAll('li')]
    .filter((item) => item.className.includes('max-md:hidden'))
    .map((item) => item.textContent)
  unmount()
  return items.join(' ')
}

test('shows the first, last and neighbouring pages', () => {
  expect(shown(1, 9)).toBe('1 2 3 … 9')
  expect(shown(2, 9)).toBe('1 2 3 … 9')
  expect(shown(3, 9)).toBe('1 2 3 4 … 9')
  // A gap never stands for one page.
  expect(shown(4, 9)).toBe('1 2 3 4 5 … 9')
  expect(shown(5, 9)).toBe('1 … 4 5 6 … 9')
  expect(shown(9, 9)).toBe('1 … 7 8 9')
  expect(shown(1, 1)).toBe('1')
  expect(shown(2, 2)).toBe('1 2')
  expect(shown(1, 5)).toBe('1 2 3 4 5')
})

const List = () => {
  const [page, setPage] = useState(8)
  return <Pagination page={page} total={9} onPageChange={setPage} />
}

test('moves with buttons and keeps focus at the end', async () => {
  const user = userEvent.setup()
  const { container } = render(<List />)
  expect(screen.getByRole('button', { name: '8' }).getAttribute('aria-current')).toBe('page')

  const next = screen.getByRole('button', { name: 'Next' })
  await user.click(next)
  expect(screen.getByRole('button', { name: '9' }).getAttribute('aria-current')).toBe('page')
  expect(screen.getByText('Page 9 of 9')).toBeTruthy()
  expect(next.getAttribute('aria-disabled')).toBe('true')
  expect(document.activeElement).toBe(next)
  await user.keyboard('{Enter}')
  expect(screen.getByText('Page 9 of 9')).toBeTruthy()

  await user.click(screen.getByRole('button', { name: '1' }))
  expect(screen.getByText('Page 1 of 9')).toBeTruthy()
  expect(await axe(container)).toHaveNoViolations()
})

test('works with links', async () => {
  const onPageChange = vi.fn()
  const { container } = render(
    <Pagination
      page={1}
      total={9}
      onPageChange={onPageChange}
      // biome-ignore lint/a11y/useAnchorContent: the page number becomes its content
      renderLink={(page) => <a href={`#page-${page}`} />}
    />,
  )
  expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Next' }).getAttribute('href')).toBe('#page-2')
  expect(screen.getByRole('link', { name: '1' }).getAttribute('aria-current')).toBe('page')
  // There is no page before the first, so this is not a link.
  expect(screen.queryByRole('link', { name: 'Previous' })).toBeNull()
  await userEvent.click(screen.getByRole('link', { name: '3' }))
  expect(onPageChange).toHaveBeenCalledWith(3)
  expect(await axe(container)).toHaveNoViolations()
})
