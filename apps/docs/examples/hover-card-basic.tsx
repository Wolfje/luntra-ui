import { Avatar, Button, HoverCard, HoverCardContent, HoverCardTrigger } from '@wolfje/luntra-ui'

const HoverCardBasicExample = () => (
  <p>
    <HoverCard>
      <HoverCardTrigger>Ada Moss</HoverCardTrigger>
      <HoverCardContent aria-label="About Ada Moss">
        <div className="flex items-center gap-3">
          <Avatar name="Ada Moss" aria-hidden="true" />
          <div>
            <strong className="block font-semibold">Ada Moss</strong>
            <span className="text-caption text-ink-muted">Product designer, London</span>
          </div>
        </div>
        <p className="mt-3">Leads checkout and billing. Usually replies within an hour.</p>
        <div className="mt-4 flex gap-2">
          <Button size="sm" className="flex-1">
            Message
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            Profile
          </Button>
        </div>
      </HoverCardContent>
    </HoverCard>{' '}
    moved the project to Live.
  </p>
)

export default HoverCardBasicExample
