import {
  ToggleGroup,
  ToggleGroupItem,
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarItem,
  ToolbarSeparator,
} from '@wolfje/luntra-ui'
import { Bold, Image, Italic, Link, Redo2, Underline, Undo2 } from 'lucide-react'

const styles = [
  { name: 'Bold', icon: Bold },
  { name: 'Italic', icon: Italic },
  { name: 'Underline', icon: Underline },
]

const ToolbarBasic = () => (
  <Toolbar aria-label="Text">
    <ToggleGroup
      multiple
      size="sm"
      defaultValue={['Bold']}
      aria-label="Style"
      className="shrink-0 flex-nowrap"
    >
      {styles.map(({ name, icon: Icon }) => (
        <ToolbarItem key={name} render={<ToggleGroupItem value={name} />} aria-label={name}>
          <Icon aria-hidden />
        </ToolbarItem>
      ))}
    </ToggleGroup>
    <ToolbarSeparator />
    <ToolbarGroup aria-label="Insert">
      <ToolbarButton aria-label="Link">
        <Link aria-hidden />
      </ToolbarButton>
      <ToolbarButton aria-label="Image">
        <Image aria-hidden />
      </ToolbarButton>
    </ToolbarGroup>
    <ToolbarSeparator />
    <ToolbarGroup aria-label="History">
      <ToolbarButton aria-label="Undo">
        <Undo2 aria-hidden />
      </ToolbarButton>
      <ToolbarButton aria-label="Redo" disabled>
        <Redo2 aria-hidden />
      </ToolbarButton>
    </ToolbarGroup>
  </Toolbar>
)

export default ToolbarBasic
