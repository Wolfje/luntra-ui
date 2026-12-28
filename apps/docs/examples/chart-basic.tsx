import { SegmentedControl, SegmentedControlItem } from '@wolfje/luntra-ui'
import { Chart, type ChartType } from '@wolfje/luntra-ui/chart'
import { useState } from 'react'

const visitors = [
  { month: 'Jan', desktop: 4200, mobile: 2900, tablet: 900 },
  { month: 'Feb', desktop: 4450, mobile: 3200, tablet: 950 },
  { month: 'Mar', desktop: 4700, mobile: 3600, tablet: 1000 },
  { month: 'Apr', desktop: 4600, mobile: 3900, tablet: 980 },
  { month: 'May', desktop: 4900, mobile: 4300, tablet: 1020 },
  { month: 'Jun', desktop: 5100, mobile: 4800, tablet: 1100 },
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

const types: ChartType[] = ['line', 'area', 'bar', 'stacked']

const ChartBasicExample = () => {
  const [type, setType] = useState<ChartType>('line')

  return (
    <Chart
      type={type}
      title="Visitors by device"
      level={2}
      description="Per month, 2026"
      data={visitors}
      x="month"
      xLabel="Month"
      series={devices}
      className="w-full"
      actions={
        <SegmentedControl
          aria-label="Type"
          value={type}
          onValueChange={(value) => setType(value as ChartType)}
        >
          {types.map((type) => (
            <SegmentedControlItem key={type} value={type} className="capitalize">
              {type}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      }
    />
  )
}

export default ChartBasicExample
