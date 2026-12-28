import { Users } from 'lucide-react'
import { Avatar, AvatarFallback } from 'luntra-ui'

const AvatarIconExample = () => (
  <Avatar name="Design team">
    <AvatarFallback>
      <Users aria-hidden="true" className="size-5" />
    </AvatarFallback>
  </Avatar>
)

export default AvatarIconExample
