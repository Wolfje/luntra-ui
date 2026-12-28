import { Chart } from '@wolfje/luntra-ui/chart'

const visitors = [
  { month: 'Jul', desktop: 4800, mobile: 5200, tablet: 1250 },
  { month: 'Aug', desktop: 4500, mobile: 5400, tablet: 1300 },
  { month: 'Sep', desktop: 5300, mobile: 5600, tablet: 1080 },
  { month: 'Oct', desktop: 5700, mobile: 6200, tablet: 1010 },
  { month: 'Nov', desktop: 6100, mobile: 6900, tablet: 990 },
  { month: 'Dec', desktop: 5800, mobile: 7400, tablet: 1050 },
]

const devices = [
  { key: 'desktop', label: 'Desktop' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'tablet', label: 'Tablet' },
]

const ChartStackedExample = () => (
  <Chart
    type="stacked"
    title="All visitors, by device"
    description="Per month, 2026"
    data={visitors}
    x="month"
    xLabel="Month"
    series={devices}
    className="w-full"
  />
)

export default ChartStackedExample
