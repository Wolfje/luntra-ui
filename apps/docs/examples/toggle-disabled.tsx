import { Toggle } from '@wolfje/luntra-ui'
import { Pin } from 'lucide-react'

const ToggleDisabled = () => (
  <>
    <Toggle variant="outline" disabled>
      <Pin aria-hidden />
      Pin
    </Toggle>
    <Toggle variant="outline" disabled defaultPressed>
      <Pin aria-hidden />
      Pin
    </Toggle>
  </>
)

export default ToggleDisabled
