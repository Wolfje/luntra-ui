import { Progress, ProgressLabel } from '@wolfje/luntra-ui'

const ProgressIndeterminateExample = () => (
  <Progress value={null} className="max-w-md">
    <ProgressLabel>Preparing your export</ProgressLabel>
  </Progress>
)

export default ProgressIndeterminateExample
