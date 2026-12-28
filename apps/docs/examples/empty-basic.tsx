import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@wolfje/luntra-ui'
import { Inbox, Plus } from 'lucide-react'

const EmptyBasicExample = () => (
  <Empty className="w-full">
    <EmptyHeader>
      <EmptyMedia>
        <Inbox aria-hidden="true" />
      </EmptyMedia>
      <EmptyTitle level={2}>No projects yet</EmptyTitle>
      <EmptyDescription>Create one to share work with your team.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button>
        <Plus aria-hidden="true" />
        New project
      </Button>
    </EmptyContent>
  </Empty>
)

export default EmptyBasicExample
