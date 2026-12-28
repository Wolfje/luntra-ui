import { ToggleGroup, ToggleGroupItem } from '@wolfje/luntra-ui'
import { Bold, Italic, Strikethrough, Underline } from 'lucide-react'

const ToggleGroupBasic = () => (
  <ToggleGroup multiple variant="outline" defaultValue={['bold', 'italic']} aria-label="Text style">
    <ToggleGroupItem value="bold" aria-label="Bold">
      <Bold aria-hidden />
    </ToggleGroupItem>
    <ToggleGroupItem value="italic" aria-label="Italic">
      <Italic aria-hidden />
    </ToggleGroupItem>
    <ToggleGroupItem value="underline" aria-label="Underline">
      <Underline aria-hidden />
    </ToggleGroupItem>
    <ToggleGroupItem value="strikethrough" aria-label="Strikethrough">
      <Strikethrough aria-hidden />
    </ToggleGroupItem>
  </ToggleGroup>
)

export default ToggleGroupBasic
