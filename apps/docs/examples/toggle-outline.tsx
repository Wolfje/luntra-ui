import { Toggle } from '@wolfje/luntra-ui'
import { Grid3x3, Pin } from 'lucide-react'

const ToggleOutline = () => (
  <>
    <Toggle variant="outline" defaultPressed>
      <Grid3x3 aria-hidden />
      Show grid
    </Toggle>
    <Toggle variant="outline">
      <Pin aria-hidden />
      Pin
    </Toggle>
  </>
)

export default ToggleOutline
