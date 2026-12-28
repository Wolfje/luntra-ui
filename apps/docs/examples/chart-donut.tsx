import { Chart } from '@wolfje/luntra-ui/chart'

const sources = [
  { source: 'Search', visits: 5700 },
  { source: 'Direct', visits: 3420 },
  { source: 'Social', visits: 2565 },
  { source: 'Email', visits: 1710 },
  { source: 'Referral', visits: 855 },
]

const ChartDonutExample = () => (
  <Chart
    type="donut"
    title="Where visitors come from"
    description="Visits in December 2026"
    data={sources}
    x="source"
    xLabel="Source"
    series={[{ key: 'visits', label: 'Visits' }]}
    className="w-full"
  />
)

export default ChartDonutExample
