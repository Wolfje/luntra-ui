import { Avatar, AvatarGroup, AvatarGroupCount } from '@wolfje/luntra-ui'

const AvatarGroupExample = () => (
  <AvatarGroup aria-label="Members">
    <Avatar name="Jonas Kerr" />
    <Avatar name="Rosa Tan" />
    <Avatar name="Lena Voss" />
    <AvatarGroupCount count={4} />
  </AvatarGroup>
)

export default AvatarGroupExample
