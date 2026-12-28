import { Skeleton } from '@wolfje/luntra-ui'

const SkeletonBasicExample = () => (
  <div className="flex w-full max-w-md items-center gap-4">
    <Skeleton className="size-10 rounded-full" />
    <div className="grid flex-1 gap-2">
      <Skeleton className="h-3.5 w-3/5" />
      <Skeleton className="h-3.5 w-full" />
    </div>
  </div>
)

export default SkeletonBasicExample
