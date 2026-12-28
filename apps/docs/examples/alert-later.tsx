import { Alert, AlertDescription, AlertTitle, Button } from '@wolfje/luntra-ui'
import { useState } from 'react'

const AlertLater = () => {
  const [hasFailed, setHasFailed] = useState(false)
  return (
    <div className="grid w-full justify-items-start gap-3">
      <Button variant="outline" onClick={() => setHasFailed(!hasFailed)}>
        {hasFailed ? 'Start again' : 'Upload a large file'}
      </Button>
      {hasFailed && (
        <Alert role="alert" variant="destructive" className="w-full">
          <AlertTitle>Upload failed.</AlertTitle>
          <AlertDescription>The file is over 20 MB. Try a smaller one.</AlertDescription>
        </Alert>
      )}
    </div>
  )
}

export default AlertLater
