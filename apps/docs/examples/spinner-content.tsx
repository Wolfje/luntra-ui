import { Spinner } from '@wolfje/luntra-ui'

const SpinnerContent = () => (
  <div
    role="status"
    className="grid h-40 w-full max-w-sm place-content-center justify-items-center gap-3 rounded-card border border-line bg-surface"
  >
    <Spinner aria-hidden className="text-primary-ink" />
    <p className="font-normal text-ink-muted text-ui">Loading projects</p>
  </div>
)

export default SpinnerContent
