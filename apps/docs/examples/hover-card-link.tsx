import { HoverCard, HoverCardContent, HoverCardTrigger } from '@wolfje/luntra-ui'

const HoverCardLinkExample = () => (
  <p>
    Read the{' '}
    <HoverCard>
      <HoverCardTrigger href="#release-notes">release notes</HoverCardTrigger>
      <HoverCardContent aria-label="About the release notes">
        <strong className="font-semibold">Release notes</strong>
        <p className="mt-1 text-ink-muted">What changed in December, in two minutes.</p>
      </HoverCardContent>
    </HoverCard>
    .
  </p>
)

export default HoverCardLinkExample
