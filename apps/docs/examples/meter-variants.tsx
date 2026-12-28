import { Meter, MeterLabel, MeterValue } from '@wolfje/luntra-ui'
import { CircleAlert, TriangleAlert } from 'lucide-react'

const MeterVariantsExample = () => (
  <div className="grid w-full max-w-md gap-6">
    <Meter value={3} max={10} valueText="3 of 10" variant="success">
      <MeterLabel>Open tasks</MeterLabel>
      <MeterValue />
    </Meter>
    <div>
      <Meter value={9} max={10} valueText="9 of 10" variant="warning">
        <MeterLabel>Seats</MeterLabel>
        <MeterValue />
      </Meter>
      <p className="mt-2 flex gap-2 font-normal text-ui">
        <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-warning" />
        One seat left. Add seats before you invite more people.
      </p>
    </div>
    <div>
      <Meter value={1000} max={1000} valueText="1,000 of 1,000" variant="destructive">
        <MeterLabel>Messages this month</MeterLabel>
        <MeterValue />
      </Meter>
      <p className="mt-2 flex gap-2 font-normal text-ui">
        <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-danger" />
        No messages left until 1 January.
      </p>
    </div>
  </div>
)

export default MeterVariantsExample
