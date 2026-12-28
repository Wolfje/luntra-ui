import { Meter, MeterLabel, MeterValue } from '@wolfje/luntra-ui'

const MeterBasicExample = () => (
  <Meter value={12.8} max={20} valueText="12.8 of 20 GB" className="max-w-md">
    <MeterLabel>Storage</MeterLabel>
    <MeterValue />
  </Meter>
)

export default MeterBasicExample
