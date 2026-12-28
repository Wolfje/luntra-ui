import { Avatar, AvatarFallback } from '@wolfje/luntra-ui'
import { Users } from 'lucide-react'

const AvatarIconExample = () => (
  <Avatar name="Design team">
    <AvatarFallback>
      <Users aria-hidden="true" className="size-5" />
    </AvatarFallback>
  </Avatar>
)

export default AvatarIconExample
