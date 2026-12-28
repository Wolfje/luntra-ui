import {
  Button,
  Field,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from '@wolfje/luntra-ui'
import { Paperclip } from 'lucide-react'
import { useState } from 'react'

const InputGroupTextareaExample = () => {
  const [comment, setComment] = useState('Looks good. Can we ship it on Monday?')

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Comment</FieldLabel>
      <InputGroup>
        <InputGroupTextarea
          maxLength={280}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
        <InputGroupAddon align="block-end">
          <InputGroupButton aria-label="Attach a file">
            <Paperclip aria-hidden="true" />
          </InputGroupButton>
          <InputGroupText className="ml-auto text-caption tabular-nums">
            {comment.length} / 280
          </InputGroupText>
          <Button size="sm">Send</Button>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  )
}

export default InputGroupTextareaExample
