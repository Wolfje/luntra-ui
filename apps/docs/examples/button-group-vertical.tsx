import { Minus, Plus } from 'lucide-react'
import { Button, ButtonGroup } from 'luntra-ui'

const ButtonGroupVertical = () => (
  <ButtonGroup orientation="vertical" aria-label="Zoom">
    <Button variant="outline" size="icon" aria-label="Zoom in">
      <Plus aria-hidden />
    </Button>
    <Button variant="outline" size="icon" aria-label="Zoom out">
      <Minus aria-hidden />
    </Button>
  </ButtonGroup>
)

export default ButtonGroupVertical
