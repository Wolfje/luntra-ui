import { Hand, MousePointer2, Pencil, Type } from 'lucide-react'
import { ToggleGroup, ToggleGroupItem } from 'luntra-ui'

const ToggleGroupVertical = () => (
  <ToggleGroup
    orientation="vertical"
    variant="outline"
    defaultValue={['select']}
    aria-label="Drawing tool"
  >
    <ToggleGroupItem value="select" aria-label="Select">
      <MousePointer2 aria-hidden />
    </ToggleGroupItem>
    <ToggleGroupItem value="move" aria-label="Move">
      <Hand aria-hidden />
    </ToggleGroupItem>
    <ToggleGroupItem value="draw" aria-label="Draw">
      <Pencil aria-hidden />
    </ToggleGroupItem>
    <ToggleGroupItem value="text" aria-label="Text">
      <Type aria-hidden />
    </ToggleGroupItem>
  </ToggleGroup>
)

export default ToggleGroupVertical
