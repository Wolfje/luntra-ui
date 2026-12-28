import { Avatar, Card } from '@wolfje/luntra-ui'
import { Markdown } from '@wolfje/luntra-ui/markdown'

const comment = `## Ready for review

The new steps are in. Two things to check:

- The **receipt** page on a small screen
- Wording of the \`card_declined\` error`

const MarkdownBasicExample = () => (
  <Card className="flex w-full max-w-xl flex-row gap-3 p-5">
    <Avatar name="Ada Moss" aria-hidden="true" />
    <div className="grid min-w-0 flex-1 gap-2">
      <p className="text-ui">
        Ada Moss <span className="font-normal text-caption text-ink-muted">28 Dec</span>
      </p>
      <Markdown>{comment}</Markdown>
    </div>
  </Card>
)

export default MarkdownBasicExample
