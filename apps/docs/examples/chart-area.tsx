import { Chart } from '@wolfje/luntra-ui/chart'

const visitors = [
  { month: 'Jan', tablet: 900 },
  { month: 'Feb', tablet: 950 },
  { month: 'Mar', tablet: 1000 },
  { month: 'Apr', tablet: 980 },
  { month: 'May', tablet: 1020 },
  { month: 'Jun', tablet: 1100 },
  { month: 'Jul', tablet: 1250 },
  { month: 'Aug', tablet: 1300 },
  { month: 'Sep', tablet: 1080 },
  { month: 'Oct', tablet: 1010 },
  { month: 'Nov', tablet: 990 },
  { month: 'Dec', tablet: 1050 },
]

const devices = [{ key: 'tablet', label: 'Tablet', color: 3 as const }]

const ChartAreaExample = () => (
  <Chart
    type="area"
    title="Visitors on tablets"
    description="Per month, 2026"
    data={visitors}
    x="month"
    xLabel="Month"
    series={devices}
    className="w-full"
  />
)

export default ChartAreaExample
