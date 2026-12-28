import {
  Avatar,
  Button,
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
  Skeleton,
} from '@wolfje/luntra-ui'
import { useState } from 'react'

const SkeletonLoadingExample = () => {
  const [loading, setLoading] = useState(false)

  const load = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div className="grid w-full max-w-md gap-4">
      <Button variant="outline" size="sm" className="justify-self-start" onClick={load}>
        Load again
      </Button>
      <p role="status" className="sr-only">
        {loading ? 'Loading the person' : 'The person has loaded'}
      </p>
      <div aria-busy={loading}>
        {loading ? (
          <div className="flex items-center gap-3 p-3 max-md:min-h-16">
            <Skeleton className="size-10 rounded-full" />
            <div className="grid flex-1 gap-2">
              <Skeleton className="h-3.5 w-2/5" />
              <Skeleton className="h-3 w-3/5" />
            </div>
          </div>
        ) : (
          <Item>
            <ItemMedia>
              <Avatar name="Ada Moss" aria-hidden="true" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Ada Moss</ItemTitle>
              <ItemDescription>ada@example.com</ItemDescription>
            </ItemContent>
          </Item>
        )}
      </div>
    </div>
  )
}

export default SkeletonLoadingExample
