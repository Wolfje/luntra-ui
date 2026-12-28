import { Field, FieldLabel } from '@wolfje/luntra-ui'
import { MarkdownEditor, type MarkdownTool } from '@wolfje/luntra-ui/markdown'

const tools: MarkdownTool[][] = [['bold', 'italic', 'link'], ['bulleted-list']]

const MarkdownEditorToolsExample = () => (
  <Field name="comment" className="w-full">
    <FieldLabel>Comment</FieldLabel>
    <MarkdownEditor tools={tools} defaultView="write" height={160} placeholder="Say something" />
  </Field>
)

export default MarkdownEditorToolsExample
