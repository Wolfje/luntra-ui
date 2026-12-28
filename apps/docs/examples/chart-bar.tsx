import { Chart } from '@wolfje/luntra-ui/chart'

const visitors = [
  { month: 'Jul', desktop: 4800, mobile: 5200 },
  { month: 'Aug', desktop: 4500, mobile: 5400 },
  { month: 'Sep', desktop: 5300, mobile: 5600 },
  { month: 'Oct', desktop: 5700, mobile: 6200 },
  { month: 'Nov', desktop: 6100, mobile: 6900 },
  { month: 'Dec', desktop: 5800, mobile: 7400 },
]

const devices = [
  { key: 'desktop', label: 'Desktop' },
  { key: 'mobile', label: 'Mobile' },
]

const ChartBarExample = () => (
  <Chart
    type="bar"
    title="Visitors by device"
    description="Per month, 2026"
    data={visitors}
    x="month"
    xLabel="Month"
    series={devices}
    className="w-full"
  />
)

export default ChartBarExample
