import { Progress, ProgressLabel, ProgressValue } from '@wolfje/luntra-ui'

const ProgressBasicExample = () => (
  <div className="grid w-full max-w-md gap-6">
    <Progress value={64}>
      <ProgressLabel>Uploading 14 files</ProgressLabel>
      <ProgressValue />
    </Progress>
    <Progress value={0}>
      <ProgressLabel>Starting</ProgressLabel>
      <ProgressValue />
    </Progress>
    <Progress value={100}>
      <ProgressLabel>Done</ProgressLabel>
      <ProgressValue />
    </Progress>
  </div>
)

export default ProgressBasicExample
