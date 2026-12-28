import { ToggleGroup, ToggleGroupItem } from '@wolfje/luntra-ui'
import { TextAlignCenter, TextAlignEnd, TextAlignStart } from 'lucide-react'

const ToggleGroupSingle = () => (
  <ToggleGroup variant="outline" defaultValue={['left']} aria-label="Text alignment">
    <ToggleGroupItem value="left" aria-label="Align left">
      <TextAlignStart aria-hidden />
    </ToggleGroupItem>
    <ToggleGroupItem value="centre" aria-label="Align centre">
      <TextAlignCenter aria-hidden />
    </ToggleGroupItem>
    <ToggleGroupItem value="right" aria-label="Align right">
      <TextAlignEnd aria-hidden />
    </ToggleGroupItem>
  </ToggleGroup>
)

export default ToggleGroupSingle
