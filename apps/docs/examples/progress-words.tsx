import { Progress, ProgressLabel, ProgressValue } from '@wolfje/luntra-ui'

const ProgressWordsExample = () => (
  <Progress value={9} max={14} valueText="9 of 14 files" className="max-w-md">
    <ProgressLabel>Uploading</ProgressLabel>
    <ProgressValue />
  </Progress>
)

export default ProgressWordsExample
