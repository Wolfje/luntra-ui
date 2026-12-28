import { Card, Skeleton } from '@wolfje/luntra-ui'

const SkeletonCardExample = () => (
  <Card className="grid w-full max-w-md gap-3">
    <Skeleton className="h-28 w-full rounded-control" />
    <Skeleton className="h-4 w-2/5" />
    <Skeleton className="h-3.5 w-full" />
    <Skeleton className="h-3.5 w-4/5" />
  </Card>
)

export default SkeletonCardExample
