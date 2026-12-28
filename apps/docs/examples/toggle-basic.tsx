import { Toggle } from '@wolfje/luntra-ui'
import { Bold, Bookmark, Pin } from 'lucide-react'

const ToggleBasic = () => (
  <>
    <Toggle defaultPressed aria-label="Bold">
      <Bold aria-hidden />
    </Toggle>
    <Toggle aria-label="Pin">
      <Pin aria-hidden />
    </Toggle>
    <Toggle defaultPressed>
      <Bookmark aria-hidden />
      Bookmark
    </Toggle>
    <Toggle>Unread only</Toggle>
  </>
)

export default ToggleBasic
