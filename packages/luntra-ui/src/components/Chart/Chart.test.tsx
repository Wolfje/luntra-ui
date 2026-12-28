import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Chart, type ChartProps, type ChartType } from '../../chart'

const visitors = [
  { month: 'Oct', desktop: 5700, mobile: 6200 },
  { month: 'Nov', desktop: 6100, mobile: 6900 },
  { month: 'Dec', desktop: 5800, mobile: 7400 },
]
const devices = [
  { key: 'desktop', label: 'Desktop' },
  { key: 'mobile', label: 'Mobile' },
]
const sources = ['Direct 20', 'Search 40', 'Social 15', 'Email 10', 'Ads 8', 'Referral 7'].map(
  (one) => ({ source: one.split(' ')[0], visits: Number(one.split(' ')[1]) }),
)

const Visitors = (props: Partial<ChartProps>) => (
  <Chart type="line" title="Visitors" data={visitors} x="month" series={devices} {...props} />
)
const Sources = (props: Partial<ChartProps>) => (
  <Chart
    type="donut"
    title="Sources"
    data={sources}
    x="source"
    series={[{ key: 'visits', label: 'Visits' }]}
    {...props}
  />
)

const plot = () => screen.getByRole('application', { name: 'Visitors' })

test('names the figure and the plot, and says how to read it', () => {
  render(<Visitors description="Per month" />)
  expect(screen.getByRole('figure', { name: 'Visitors' })).toBeTruthy()
  expect(screen.getByRole('heading', { level: 3, name: 'Visitors' })).toBeTruthy()
  const hint = document.getElementById(plot().getAttribute('aria-describedby') ?? '')
  expect(hint?.textContent).toContain('arrow keys')
})

test.each<[ChartType, string]>([
  ['line', '.recharts-line'],
  ['area', '.recharts-area'],
  ['bar', '.recharts-bar'],
  ['stacked', '.recharts-bar'],
])('draws each series as %s', (type, selector) => {
  render(<Visitors type={type} />)
  expect(plot().querySelectorAll(selector)).toHaveLength(2)
})

test('reads each value with the arrow keys', async () => {
  render(<Visitors type="stacked" />)
  plot().focus()
  // The first value is there at once.
  await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Oct'))
  fireEvent.keyDown(plot(), { key: 'ArrowRight' })
  await waitFor(() =>
    expect(screen.getByRole('status').textContent).toBe(
      'Nov: Desktop 6,100, Mobile 6,900, Total 13,000',
    ),
  )
})

test('hides a series from the legend, but not the last one', async () => {
  const user = userEvent.setup()
  render(<Visitors />)
  const desktop = screen.getByRole('button', { name: 'Desktop' })
  const mobile = screen.getByRole('button', { name: 'Mobile' })
  const colour = () => plot().querySelector('.recharts-line-curve')?.getAttribute('stroke')
  await user.click(desktop)
  expect(desktop.getAttribute('aria-pressed')).toBe('false')
  expect(plot().querySelectorAll('.recharts-line')).toHaveLength(1)
  // It keeps its own colour.
  expect(colour()).toBe('var(--chart-2)')
  await user.click(mobile)
  expect(mobile.getAttribute('aria-pressed')).toBe('true')
  await user.click(desktop)
  expect(plot().querySelectorAll('.recharts-line')).toHaveLength(2)
})

test('shows the same data as a table', async () => {
  const user = userEvent.setup()
  render(<Visitors format={(value) => `${value} visits`} xLabel="Month" />)
  await user.click(screen.getByRole('button', { name: 'Show table' }))
  const table = screen.getByRole('table', { name: 'Visitors' })
  expect(
    within(table)
      .getAllByRole('columnheader')
      .map((one) => one.textContent),
  ).toEqual(['Month', 'Desktop', 'Mobile'])
  expect(within(table).getByRole('row', { name: 'Nov 6100 visits 6900 visits' })).toBeTruthy()
  expect(screen.queryByRole('application')).toBeNull()
  await user.click(screen.getByRole('button', { name: 'Show chart' }))
  expect(plot()).toBeTruthy()
})

test('ranks from the highest number', () => {
  render(<Sources type="ranked" />)
  const rows = screen.getAllByRole('listitem').map(({ textContent }) => textContent)
  expect(rows[0]).toBe('Search40')
  expect(rows).toHaveLength(6)
})

test('joins the small parts of a donut, and hides a part', async () => {
  const user = userEvent.setup()
  render(<Sources />)
  const legend = within(screen.getByRole('group', { name: 'Sources' }))
  expect(legend.getAllByRole('button').map(({ textContent }) => textContent)).toEqual([
    'Search 40 40%',
    'Direct 20 20%',
    'Social 15 15%',
    'Email 10 10%',
    'Other 15 15%',
  ])
  await user.click(legend.getByRole('button', { name: /Search/ }))
  expect(legend.getByRole('button', { name: /Direct/ }).textContent).toBe('Direct 20 33%')
  // The table still has every row.
  await user.click(screen.getByRole('button', { name: 'Show table' }))
  expect(screen.getAllByRole('row')).toHaveLength(7)
  expect(screen.getByRole('row', { name: 'Referral 7 7%' })).toBeTruthy()
})

test('has a loading and an empty state', () => {
  const { rerender } = render(<Visitors data={[]} loading />)
  expect(screen.getByRole('status').textContent).toBe('Loading')
  expect(screen.getByRole('figure').getAttribute('aria-busy')).toBe('true')
  rerender(<Visitors data={[]} />)
  expect(screen.getByText('No data yet')).toBeTruthy()
  rerender(<Visitors data={[]} empty={<p>No visits yet</p>} />)
  expect(screen.getByText('No visits yet')).toBeTruthy()
})

test('leaves out missing numbers', async () => {
  const user = userEvent.setup()
  render(<Visitors data={[{ month: 'Oct', desktop: 5 }]} />)
  await user.click(screen.getByRole('button', { name: 'Show table' }))
  expect(screen.getByRole('row', { name: 'Oct 5 –' })).toBeTruthy()
})

test.each<ChartType>(['line', 'stacked', 'ranked', 'donut'])(
  'has no accessibility violations as %s',
  async (type) => {
    const { container } = render(<Visitors type={type} />)
    expect(await axe(container)).toHaveNoViolations()
  },
)
