import { Spinner } from '@wolfje/luntra-ui'

const SpinnerText = () => (
  <>
    <span className="flex items-center gap-2 text-ink-muted text-ui">
      <Spinner size="sm" aria-hidden />
      Saving
    </span>
    <span className="flex items-center gap-2 text-ink text-ui">
      <Spinner size="sm" aria-hidden />
      Checking the code
    </span>
  </>
)

export default SpinnerText
