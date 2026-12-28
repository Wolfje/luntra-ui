import { Grid3x3, Pin } from 'lucide-react'
import { Toggle } from 'luntra-ui'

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
