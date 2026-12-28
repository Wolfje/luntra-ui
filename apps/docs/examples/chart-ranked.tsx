import { Chart } from '@wolfje/luntra-ui/chart'

const pages = [
  { path: '/pricing', visits: 3980 },
  { path: '/docs', visits: 3120 },
  { path: '/blog/launch', visits: 2240 },
  { path: '/changelog', visits: 1310 },
  { path: '/careers', visits: 640 },
]

const ChartRankedExample = () => (
  <Chart
    type="ranked"
    title="Top pages"
    description="Visits in December 2026"
    data={pages}
    x="path"
    xLabel="Page"
    series={[{ key: 'visits', label: 'Visits' }]}
    className="w-full"
  />
)

export default ChartRankedExample
