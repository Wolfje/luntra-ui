import { Toggle } from '@wolfje/luntra-ui'
import { Bookmark } from 'lucide-react'

const ToggleSizes = () => (
  <>
    <Toggle variant="outline" size="sm">
      <Bookmark aria-hidden />
      Small
    </Toggle>
    <Toggle variant="outline">
      <Bookmark aria-hidden />
      Default
    </Toggle>
    <Toggle variant="outline" size="lg">
      <Bookmark aria-hidden />
      Large
    </Toggle>
  </>
)

export default ToggleSizes
