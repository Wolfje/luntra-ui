import { Pencil, Plus } from 'lucide-react'
import { Button } from 'luntra-ui'

const ButtonIcons = () => (
  <>
    <Button>
      <Plus aria-hidden />
      New project
    </Button>
    <Button variant="outline" size="icon" aria-label="Edit">
      <Pencil aria-hidden />
    </Button>
  </>
)

export default ButtonIcons
