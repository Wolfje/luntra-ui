import {
  Button,
  Toolbar,
  ToolbarButton,
  ToolbarInput,
  ToolbarItem,
  ToolbarSeparator,
} from '@wolfje/luntra-ui'
import { Archive } from 'lucide-react'

const ToolbarControls = () => (
  <Toolbar aria-label="Projects">
    <ToolbarInput type="search" aria-label="Find a project" placeholder="Find a project" />
    <ToolbarSeparator />
    <ToolbarButton>
      <Archive aria-hidden />
      Archive
    </ToolbarButton>
    <ToolbarItem render={<Button size="sm" />}>New project</ToolbarItem>
  </Toolbar>
)

export default ToolbarControls
