import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { OrgChart, OrgChartCheck, type OrgChartProps } from './OrgChart'

interface Part {
  name: string
  parts?: Part[]
}

const car: Part = {
  name: 'Car',
  parts: [
    { name: 'Engine', parts: [{ name: 'Pump', parts: [{ name: 'Valve' }] }, { name: 'Belt' }] },
    { name: 'Body' },
  ],
}

const Parts = (props: Partial<OrgChartProps<Part>>) => (
  <OrgChart
    aria-label="Parts"
    data={car}
    getChildren={({ parts }) => parts}
    getId={({ name }) => name}
    getName={({ name }) => name}
    renderNode={({ name }) => (
      <span>
        <OrgChartCheck />
        <span>{name}</span>
      </span>
    )}
    showProgress
    {...props}
  />
)

const check = (name: string) => screen.getByRole('checkbox', { name: `${name} complete` })
const isOn = (name: string) => check(name).getAttribute('aria-checked') === 'true'
const isDisabled = (name: string) => check(name).getAttribute('aria-disabled') === 'true'
const toggle = (name: string) => screen.getByRole('button', { name: new RegExp(`below ${name}$`) })
const isOpen = (name: string) => toggle(name).getAttribute('aria-expanded') === 'true'

test('shows a tree, open to the level you say', () => {
  const { unmount } = render(<Parts />)
  expect(screen.getByRole('region', { name: 'Parts' })).toBeTruthy()
  const top = screen.getAllByRole('listitem')[0] as HTMLElement
  expect(within(top).getAllByRole('listitem')).toHaveLength(4)
  expect(screen.queryByText('Valve')).toBeNull()
  expect(toggle('Pump').textContent).toBe('1')
  unmount()
  render(<Parts defaultDepth={1} />)
  expect(screen.getAllByRole('listitem')).toHaveLength(1)
  expect(screen.getByRole('button', { name: '5 below Car' })).toBeTruthy()
})

test('opens and closes a branch, with the keyboard too', async () => {
  const user = userEvent.setup()
  render(<Parts toolbar={false} />)
  await user.click(toggle('Pump'))
  expect(screen.getByText('Valve')).toBeTruthy()
  toggle('Engine').focus()
  await user.keyboard('{Enter}')
  expect(isOpen('Engine')).toBe(false)
  expect(screen.queryByText('Pump')).toBeNull()
  await user.keyboard(' ')
  // What was open inside it still is.
  expect(screen.getByText('Valve')).toBeTruthy()
})

test('opens and closes everything', async () => {
  const user = userEvent.setup()
  render(<Parts />)
  await user.click(screen.getByRole('button', { name: 'Expand all' }))
  expect(screen.getAllByRole('listitem')).toHaveLength(6)
  await user.click(screen.getByRole('button', { name: 'Collapse all' }))
  expect(screen.getAllByRole('listitem')).toHaveLength(3)
})

test('completing a node closes its branch and counts all below it', async () => {
  const user = userEvent.setup()
  const onCompletedChange = vi.fn()
  render(<Parts defaultCompleted={['Belt']} onCompletedChange={onCompletedChange} />)
  expect(screen.getByRole('status').textContent).toBe('1 of 6 complete')
  await user.click(check('Engine'))
  expect(onCompletedChange).toHaveBeenLastCalledWith(['Belt', 'Engine'])
  expect(screen.getByRole('status').textContent).toBe('4 of 6 complete')
  expect(isOpen('Engine')).toBe(false)
  // Inside it, everything is on and can't be changed.
  await user.click(toggle('Engine'))
  expect([isOn('Pump'), isDisabled('Pump')]).toEqual([true, true])
  await user.click(toggle('Engine'))
  // Undoing it gives each node its own state back.
  await user.click(check('Engine'))
  expect(isOpen('Engine')).toBe(true)
  expect([isOn('Pump'), isOn('Belt')]).toEqual([false, true])
  expect(isDisabled('Pump')).toBe(false)
  expect(screen.getByRole('status').textContent).toBe('1 of 6 complete')
})

test('starts with completed branches closed', () => {
  render(<Parts completed={['Engine']} />)
  expect(isOpen('Engine')).toBe(false)
  expect(screen.getByText('Engine').closest('[data-node]')?.hasAttribute('data-completed')).toBe(
    true,
  )
})

test('zooms in steps, within limits', async () => {
  const user = userEvent.setup()
  render(<Parts />)
  const zoomIn = screen.getByRole('button', { name: 'Zoom in' })
  const zoom = () => screen.getByRole('button', { name: /^Fit to the width/ }).textContent
  await user.click(zoomIn)
  expect(zoom()).toBe('110%')
  for (let press = 0; press < 6; press += 1) await user.click(zoomIn)
  expect(zoom()).toBe('150%')
  await user.click(screen.getByRole('button', { name: 'Zoom out' }))
  expect(zoom()).toBe('140%')
})

test('takes any content and classes for a node', () => {
  render(
    <Parts
      renderNode={({ name }) => <a href={`#${name}`}>{name}</a>}
      nodeClassName={({ name }) => (name === 'Body' ? 'border-dashed' : undefined)}
      showProgress={false}
    />,
  )
  const node = screen.getByRole('link', { name: 'Body' }).parentElement
  expect(node?.className).toContain('border-dashed')
  expect(screen.queryByRole('status')).toBeNull()
})

test('has no accessibility violations', async () => {
  const { container } = render(<Parts defaultCompleted={['Pump']} />)
  expect(await axe(container)).toHaveNoViolations()
})
