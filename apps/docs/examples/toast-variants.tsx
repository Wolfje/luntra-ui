import { Button, type ToastOptions, toast } from '@wolfje/luntra-ui'

const messages: ToastOptions[] = [
  { title: 'Link copied' },
  { title: 'A new version is ready', variant: 'info' },
  { title: 'Changes saved', variant: 'success' },
  { title: 'Storage is almost full', description: '1 GB left of 20.', variant: 'warning' },
  { title: 'Could not send', description: 'Check your connection.', variant: 'destructive' },
]

const ToastVariantsExample = () => (
  <div className="flex flex-wrap gap-2">
    {messages.map((message) => (
      <Button
        key={message.variant ?? 'default'}
        variant="outline"
        size="sm"
        onClick={() => toast(message)}
      >
        {message.variant ?? 'default'}
      </Button>
    ))}
  </div>
)

export default ToastVariantsExample
