import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { screenIs } from '../../../test/screen'
import { MarkdownEditor, type MarkdownEditorProps } from '../../markdown'
import { Field, FieldDescription, FieldLabel } from '../Field/Field'

const Editor = (props: MarkdownEditorProps) => (
  <Field name="brief">
    <FieldLabel>Brief</FieldLabel>
    <MarkdownEditor {...props} />
    <FieldDescription>You can use Markdown.</FieldDescription>
  </Field>
)

const input = () => screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Brief' })
const tool = (name: string) => screen.getByRole('button', { name })
const isOn = (name: string) => tool(name).getAttribute('aria-pressed') === 'true'
const select = (text: string) => {
  const start = input().value.indexOf(text)
  input().focus()
  input().setSelectionRange(start, start + text.length)
}
const selected = () => input().value.slice(input().selectionStart, input().selectionEnd)

beforeEach(() => screenIs('large'))

test('is a field with a label and help text', () => {
  render(<Editor defaultValue="Hello" />)
  expect(input().name).toBe('brief')
  expect(input().getAttribute('aria-describedby')).toBe(
    screen.getByText('You can use Markdown.').id,
  )
})

test('shows what people write in the preview', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  render(<Editor onValueChange={onValueChange} />)
  expect(screen.getByText('Nothing to preview yet.')).toBeTruthy()
  await user.type(input(), '# Plan')
  expect(onValueChange).toHaveBeenLastCalledWith('# Plan')
  expect(await screen.findByRole('heading', { name: 'Plan' })).toBeTruthy()
})

test('a button adds a format to the selection, and removes it again', async () => {
  const user = userEvent.setup()
  render(<Editor defaultValue="A shorter flow" />)
  select('shorter')
  await user.click(tool('Bold'))
  expect(input().value).toBe('A **shorter** flow')
  expect(selected()).toBe('shorter')
  expect(isOn('Bold')).toBe(true)
  await user.click(tool('Italic'))
  expect(input().value).toBe('A **_shorter_** flow')
  await user.click(tool('Bold'))
  expect(input().value).toBe('A _shorter_ flow')
  expect([isOn('Bold'), isOn('Italic')]).toEqual([false, true])
})

test('formats lines, and changes one format for another', async () => {
  const user = userEvent.setup()
  render(<Editor defaultValue={'One\nTwo\n\nThree'} />)
  select('One\nTwo')
  await user.click(tool('Numbered list'))
  expect(input().value).toBe('1. One\n2. Two\n\nThree')
  await user.click(tool('Task list'))
  expect(input().value).toBe('- [ ] One\n- [ ] Two\n\nThree')
  expect([isOn('Task list'), isOn('Bulleted list'), isOn('Numbered list')]).toEqual([
    true,
    false,
    false,
  ])
  await user.click(tool('Task list'))
  expect(input().value).toBe('One\nTwo\n\nThree')
  select('Three')
  await user.click(tool('Heading 2'))
  await user.click(tool('Heading 3'))
  expect(input().value).toBe('One\nTwo\n\n### Three')
})

test('adds links and code blocks', async () => {
  const user = userEvent.setup()
  render(<Editor defaultValue="Read the guide" />)
  select('guide')
  await user.click(tool('Link'))
  expect(input().value).toBe('Read the [guide](https://)')
  expect(selected()).toBe('https://')
  select('Read')
  await user.click(tool('Code block'))
  expect(input().value).toBe('```\nRead the [guide](https://)\n```')
})

test('has shortcuts, and carries a list on with Enter', async () => {
  const user = userEvent.setup()
  render(<Editor />)
  await user.click(input())
  await user.keyboard('{Control>}b{/Control}now{Control>}b{/Control}')
  expect(input().value).toBe('now')
  await user.clear(input())
  await user.type(input(), '- [[x] One{Enter}Two{Enter}{Enter}Done')
  expect(input().value).toBe('- [x] One\n- [ ] Two\nDone')
  await user.clear(input())
  await user.type(input(), '9. Nine{Enter}Ten')
  expect(input().value).toBe('9. Nine\n10. Ten')
})

test('lets the browser make the change, so that it can undo it', async () => {
  const user = userEvent.setup()
  const execCommand = vi.fn(() => true)
  document.execCommand = execCommand
  render(<Editor defaultValue="Go" />)
  select('Go')
  await user.click(tool('Bold'))
  expect(execCommand).toHaveBeenCalledWith('insertText', false, '**Go**')
  Reflect.deleteProperty(document, 'execCommand')
})

test('switches between writing, both and the preview', async () => {
  const user = userEvent.setup()
  const onViewChange = vi.fn()
  render(<Editor defaultValue="Hello" onViewChange={onViewChange} />)
  expect(screen.getByRole('radio', { name: 'Split', checked: true })).toBeTruthy()
  await user.click(screen.getByRole('radio', { name: 'Preview' }))
  expect(onViewChange).toHaveBeenLastCalledWith('preview')
  // Nothing to format there, but the tools can still be found.
  expect(tool('Bold').getAttribute('aria-disabled')).toBe('true')
  await user.click(screen.getByRole('radio', { name: 'Write' }))
  expect(tool('Bold').getAttribute('aria-disabled')).not.toBe('true')
})

test('shows one side at a time on small screens', () => {
  screenIs('small')
  render(<Editor defaultValue="Hello" />)
  expect(screen.queryByRole('radio', { name: 'Split' })).toBeNull()
  expect(screen.getByRole('radio', { name: 'Write', checked: true })).toBeTruthy()
})

test('goes to the line of a block in the preview', async () => {
  const user = userEvent.setup()
  render(<Editor defaultValue={'# Plan\n\nFirst line\n\nLast'} />)
  await user.click(screen.getByText('First line', { selector: 'p' }))
  expect(document.activeElement).toBe(input())
  expect(input().selectionStart).toBe('# Plan\n\nFirst line'.length)
  await waitFor(() =>
    expect(screen.getByText('First line', { selector: 'p' }).hasAttribute('data-current')).toBe(
      true,
    ),
  )
})

test('shows only the buttons you choose', () => {
  render(<Editor tools={[['bold', 'link']]} labels={{ bold: 'Vet' }} />)
  expect(screen.getAllByRole('button').map((one) => one.getAttribute('aria-label'))).toEqual([
    'Vet',
    'Link',
  ])
})

test('has no accessibility violations', async () => {
  const { container } = render(<Editor defaultValue={'# Plan\n\n- One\n- Two'} />)
  expect(await axe(container)).toHaveNoViolations()
})
