import { Button } from '@wolfje/luntra-ui'
import { Pencil, Plus } from 'lucide-react'

export default function ButtonIcons() {
  return (
    <>
      <Button>
        <Plus aria-hidden />
        New project
      </Button>
      <Button variant="secondary" size="icon" aria-label="Edit">
        <Pencil aria-hidden />
      </Button>
    </>
  )
}
