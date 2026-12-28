import { ToggleGroup, ToggleGroupItem } from '@wolfje/luntra-ui'
import { Bold, Code, Italic, Underline } from 'lucide-react'

const ToggleGroupSpaced = () => (
  <ToggleGroup multiple defaultValue={['bold']} aria-label="Text style in a note">
    <ToggleGroupItem value="bold" aria-label="Bold">
      <Bold aria-hidden />
    </ToggleGroupItem>
    <ToggleGroupItem value="italic" aria-label="Italic">
      <Italic aria-hidden />
    </ToggleGroupItem>
    <ToggleGroupItem value="underline" aria-label="Underline">
      <Underline aria-hidden />
    </ToggleGroupItem>
    <ToggleGroupItem value="code" aria-label="Code">
      <Code aria-hidden />
    </ToggleGroupItem>
  </ToggleGroup>
)

export default ToggleGroupSpaced
