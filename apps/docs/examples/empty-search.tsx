import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@wolfje/luntra-ui'
import { SearchX } from 'lucide-react'

const EmptySearchExample = () => (
  <Empty className="w-full">
    <EmptyHeader>
      <EmptyMedia>
        <SearchX aria-hidden="true" />
      </EmptyMedia>
      <EmptyTitle>Nothing found for “invoice 2031”</EmptyTitle>
      <EmptyDescription>Check the spelling, or search in every project.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button variant="outline">Search everywhere</Button>
      <Button variant="ghost">Clear the search</Button>
    </EmptyContent>
  </Empty>
)

export default EmptySearchExample
