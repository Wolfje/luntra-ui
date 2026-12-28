import { Chart } from '@wolfje/luntra-ui/chart'

const series = [{ key: 'visits', label: 'Visits' }]

const ChartStatesExample = () => (
  <div className="grid w-full gap-5 md:grid-cols-2">
    <Chart type="line" title="Visits" data={[]} x="month" series={series} height={140} loading />
    <Chart
      type="line"
      title="Visits"
      data={[]}
      x="month"
      series={series}
      height={140}
      empty={
        <>
          <p>No visits yet</p>
          <p className="text-caption text-ink-muted">Data shows up within an hour.</p>
        </>
      }
    />
  </div>
)

export default ChartStatesExample
