import { Alert, AlertDescription, AlertTitle } from '@wolfje/luntra-ui'

const AlertBasic = () => (
  <div className="grid w-full gap-3">
    <Alert>
      <AlertTitle>A new version is ready.</AlertTitle>
      <AlertDescription>Reload to get it.</AlertDescription>
    </Alert>
    <Alert variant="success">
      <AlertTitle>Payment received.</AlertTitle>
      <AlertDescription>We sent a receipt by email.</AlertDescription>
    </Alert>
    <Alert variant="warning">
      <AlertTitle>Your trial ends in 3 days.</AlertTitle>
      <AlertDescription>Add a card to keep your projects.</AlertDescription>
    </Alert>
    <Alert variant="destructive">
      <AlertTitle>Upload failed.</AlertTitle>
      <AlertDescription>The file is over 20 MB. Try a smaller one.</AlertDescription>
    </Alert>
  </div>
)

export default AlertBasic
