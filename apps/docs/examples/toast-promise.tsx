import { Button, toast } from '@wolfje/luntra-ui'

/** Stands in for work that takes a while. */
const upload = () => new Promise<string>((resolve) => setTimeout(() => resolve('Report.pdf'), 2000))

const ToastPromiseExample = () => (
  <Button
    variant="outline"
    onClick={() =>
      toast.promise(upload(), {
        loading: 'Uploading',
        success: (name) => ({ title: `${name} is uploaded` }),
        error: { title: 'Could not upload', description: 'Try again in a minute.' },
      })
    }
  >
    Upload a file
  </Button>
)

export default ToastPromiseExample
