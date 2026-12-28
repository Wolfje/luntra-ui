import { Bookmark } from 'lucide-react'
import { Toggle } from 'luntra-ui'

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
