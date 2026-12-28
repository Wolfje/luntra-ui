import { Field, FieldDescription, FieldLabel } from '@wolfje/luntra-ui'
import { MarkdownEditor } from '@wolfje/luntra-ui/markdown'
import { useState } from 'react'

const brief = `# Checkout redesign

A **shorter payment flow** for returning customers. The goal is to get from basket to receipt in _under a minute_.

## Why now

Most people who leave do so at the address step. In our tests, saved details removed that step completely.

> I just want to press one button and be done.

## What changes

1. Saved cards and addresses are filled in
2. The basket stays visible while you pay
3. Errors appear next to the field, not at the top

### Out of scope

- Gift cards
- Paying in instalments
- The ~~old~~ existing invoice layout

## Plan

| Stage | Owner | Ready |
| --- | --- | --- |
| Design | Ada Moss | 11 January |
| Build | Jonas Kerr | 5 February |
| Launch | Rosa Tan | 22 February |

## To do

- [x] Agree the new steps
- [x] Test with eight customers
- [ ] Write the error messages
- [ ] Plan the launch email

## For developers

Turn it on for your own account with \`checkout.v2\`:

\`\`\`
luntra flags set checkout.v2 on
luntra flags list
\`\`\`

Read the [full guide](https://example.com/checkout) before you start. Questions go to **Ada**.`

const MarkdownEditorBasicExample = () => {
  const [text, setText] = useState(brief)
  const words = text.match(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu)?.length ?? 0

  return (
    <Field name="brief" className="w-full">
      <FieldLabel>Project brief</FieldLabel>
      <MarkdownEditor value={text} onValueChange={setText} markdownProps={{ level: 2 }} />
      <FieldDescription className="flex justify-between gap-4">
        You can use Markdown.
        <span className="tabular-nums">{words} words</span>
      </FieldDescription>
    </Field>
  )
}

export default MarkdownEditorBasicExample
