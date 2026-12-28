import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from '@wolfje/luntra-ui'
import { Bold, Image, Italic, Link, Redo2, Underline, Undo2 } from 'lucide-react'
import { useState } from 'react'

const styles = [
  { name: 'Bold', icon: Bold },
  { name: 'Italic', icon: Italic },
  { name: 'Underline', icon: Underline },
]

const ToolbarBasic = () => {
  const [pressed, setPressed] = useState(['Bold'])
  const toggle = (name: string) =>
    setPressed(
      pressed.includes(name) ? pressed.filter((other) => other !== name) : [...pressed, name],
    )

  return (
    <Toolbar aria-label="Text">
      <ToolbarGroup aria-label="Style">
        {styles.map(({ name, icon: Icon }) => (
          <ToolbarButton
            key={name}
            aria-label={name}
            aria-pressed={pressed.includes(name)}
            onClick={() => toggle(name)}
          >
            <Icon aria-hidden />
          </ToolbarButton>
        ))}
      </ToolbarGroup>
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
}

export default ToolbarBasic
