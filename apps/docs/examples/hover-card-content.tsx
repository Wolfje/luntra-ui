import { Badge, HoverCard, HoverCardContent, HoverCardTrigger, Progress } from '@wolfje/luntra-ui'

const HoverCardContentExample = () => (
  <p>
    <HoverCard>
      <HoverCardTrigger>Checkout redesign</HoverCardTrigger>
      <HoverCardContent aria-label="About Checkout redesign">
        <div className="flex items-center justify-between gap-3">
          <strong className="font-semibold">Checkout redesign</strong>
          <Badge variant="success">Live</Badge>
        </div>
        <p className="mt-2 text-ink-muted">A shorter payment flow with saved cards.</p>
        <Progress value={80} aria-label="Tasks" valueText="8 of 10 tasks done" className="mt-4" />
        <p className="mt-2 text-caption text-ink-muted">8 of 10 tasks done</p>
      </HoverCardContent>
    </HoverCard>{' '}
    is ready, and the{' '}
    <HoverCard>
      <HoverCardTrigger>code freeze</HoverCardTrigger>
      <HoverCardContent aria-label="What code freeze means">
        <strong className="font-semibold">Code freeze</strong>
        <p className="mt-1 text-ink-muted">
          No new work is merged after this date. Only fixes for the release go in.
        </p>
      </HoverCardContent>
    </HoverCard>{' '}
    starts on 4 January.
  </p>
)

export default HoverCardContentExample
