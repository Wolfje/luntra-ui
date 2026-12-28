import { Badge, ScrollArea } from '@wolfje/luntra-ui'

const tags = [
  'Design',
  'Mobile',
  'Research',
  'Accessibility',
  'Billing',
  'Marketing',
  'Security',
  'Onboarding',
  'Search',
]

const ScrollAreaSideways = () => (
  <ScrollArea
    orientation="horizontal"
    aria-label="Tags"
    className="w-full max-w-md rounded-card border border-line"
  >
    <div className="flex gap-2 p-4">
      {tags.map((tag) => (
        <Badge key={tag}>{tag}</Badge>
      ))}
    </div>
  </ScrollArea>
)

export default ScrollAreaSideways
