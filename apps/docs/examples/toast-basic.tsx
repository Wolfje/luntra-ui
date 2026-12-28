import { Button, Toaster, toast } from '@wolfje/luntra-ui'

const ToastBasicExample = () => (
  <>
    <Button
      variant="outline"
      onClick={() =>
        toast({
          title: 'Project archived',
          variant: 'success',
          action: { label: 'Undo', onClick: () => toast('Project is back') },
        })
      }
    >
      Archive project
    </Button>
    {/* Put this one in your app, near the root. */}
    <Toaster />
  </>
)

export default ToastBasicExample
