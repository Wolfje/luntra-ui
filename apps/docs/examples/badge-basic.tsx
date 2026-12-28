import { Badge } from '@wolfje/luntra-ui'
import { Check } from 'lucide-react'

const BadgeBasic = () => (
  <>
    <Badge>Draft</Badge>
    <Badge variant="info">In review</Badge>
    <Badge variant="success">
      <Check aria-hidden />
      Live
    </Badge>
    <Badge variant="warning">Delayed</Badge>
    <Badge variant="destructive">Failed</Badge>
  </>
)

export default BadgeBasic
