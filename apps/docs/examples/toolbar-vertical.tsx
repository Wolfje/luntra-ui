import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from '@wolfje/luntra-ui'
import { Hand, Minus, MousePointer2, Pencil, Plus } from 'lucide-react'

const ToolbarVertical = () => (
  <Toolbar orientation="vertical" aria-label="Drawing">
    <ToolbarGroup aria-label="Tools">
      <ToolbarButton aria-label="Select">
        <MousePointer2 aria-hidden />
      </ToolbarButton>
      <ToolbarButton aria-label="Move">
        <Hand aria-hidden />
      </ToolbarButton>
      <ToolbarButton aria-label="Draw">
        <Pencil aria-hidden />
      </ToolbarButton>
    </ToolbarGroup>
    <ToolbarSeparator />
    <ToolbarGroup aria-label="Zoom">
      <ToolbarButton aria-label="Zoom in">
        <Plus aria-hidden />
      </ToolbarButton>
      <ToolbarButton aria-label="Zoom out">
        <Minus aria-hidden />
      </ToolbarButton>
    </ToolbarGroup>
  </Toolbar>
)

export default ToolbarVertical
