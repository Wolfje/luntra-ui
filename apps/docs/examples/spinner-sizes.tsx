import { Spinner } from '@wolfje/luntra-ui'

const SpinnerSizes = () => (
  <div className="flex items-center gap-6 text-primary-ink">
    <Spinner size="sm" />
    <Spinner />
    <Spinner size="lg" />
  </div>
)

export default SpinnerSizes
