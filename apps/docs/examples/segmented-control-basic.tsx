import { SegmentedControl, SegmentedControlItem } from '@wolfje/luntra-ui'

const SegmentedControlBasic = () => (
  <SegmentedControl defaultValue="week" aria-label="Range" className="max-md:w-full">
    <SegmentedControlItem value="day">Day</SegmentedControlItem>
    <SegmentedControlItem value="week">Week</SegmentedControlItem>
    <SegmentedControlItem value="month">Month</SegmentedControlItem>
  </SegmentedControl>
)

export default SegmentedControlBasic
