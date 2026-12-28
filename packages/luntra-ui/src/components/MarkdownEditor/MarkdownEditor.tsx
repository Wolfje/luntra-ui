'use client'

import { Field as BaseField } from '@base-ui/react/field'
import {
  Bold,
  Code,
  Heading1,
  Heading2,
  Heading3,
  Italic,
  Link,
  List,
  ListOrdered,
  ListTodo,
  type LucideIcon,
  SquareCode,
  Strikethrough,
  TextQuote,
} from 'lucide-react'
import {
  type ComponentProps,
  Fragment,
  type KeyboardEvent,
  type MouseEvent,
  useDeferredValue,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { cn } from '../../lib/cn.js'
import { useSmallScreen } from '../../lib/use-small-screen.js'
import { Kbd } from '../Kbd/Kbd.js'
import { Markdown, type MarkdownProps } from '../Markdown/Markdown.js'
import { SegmentedControl, SegmentedControlItem } from '../SegmentedControl/SegmentedControl.js'
import { Toolbar, ToolbarButton, ToolbarSeparator } from '../Toolbar/Toolbar.js'
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip/Tooltip.js'
import {
  applyFormat,
  continueLine,
  hasFormat,
  type MarkdownChange,
  type MarkdownTool,
} from './MarkdownFormat.js'
import { lineAt, markLines, syncPanes } from './MarkdownSync.js'

export type MarkdownView = 'write' | 'split' | 'preview'

export interface MarkdownEditorLabels extends Record<MarkdownTool, string> {
  /** The names of the bar with the buttons and of the switch between the views. */
  formatting: string
  view: string
  write: string
  split: string
  preview: string
  /** Shown in the preview when there is no text. */
  nothing: string
}

const englishLabels: MarkdownEditorLabels = {
  formatting: 'Formatting',
  view: 'View',
  write: 'Write',
  split: 'Split',
  preview: 'Preview',
  nothing: 'Nothing to preview yet.',
  'heading-1': 'Heading 1',
  'heading-2': 'Heading 2',
  'heading-3': 'Heading 3',
  bold: 'Bold',
  italic: 'Italic',
  strikethrough: 'Strikethrough',
  code: 'Code',
  'bulleted-list': 'Bulleted list',
  'numbered-list': 'Numbered list',
  'task-list': 'Task list',
  quote: 'Quote',
  link: 'Link',
  'code-block': 'Code block',
}

const icons: Record<MarkdownTool, LucideIcon> = {
  'heading-1': Heading1,
  'heading-2': Heading2,
  'heading-3': Heading3,
  bold: Bold,
  italic: Italic,
  strikethrough: Strikethrough,
  code: Code,
  'bulleted-list': List,
  'numbered-list': ListOrdered,
  'task-list': ListTodo,
  quote: TextQuote,
  link: Link,
  'code-block': SquareCode,
}

const allTools: MarkdownTool[][] = [
  ['heading-1', 'heading-2', 'heading-3'],
  ['bold', 'italic', 'strikethrough', 'code'],
  ['bulleted-list', 'numbered-list', 'task-list'],
  ['quote', 'link', 'code-block'],
]

const shortcuts: Record<string, MarkdownTool> = { b: 'bold', i: 'italic', k: 'link' }
const shortcutOf = (tool: MarkdownTool) =>
  Object.keys(shortcuts).find((key) => shortcuts[key] === tool)

export interface MarkdownEditorProps
  extends Omit<ComponentProps<'textarea'>, 'value' | 'defaultValue' | 'onChange'> {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** `split` shows the text and the preview side by side. Small screens show one at a time. */
  view?: MarkdownView
  defaultView?: MarkdownView
  onViewChange?: (view: MarkdownView) => void
  /** The buttons, in groups with a line between them. */
  tools?: MarkdownTool[][]
  /** The height of the text and the preview in pixels. */
  height?: number
  /** Props for the preview, such as your own `components`. */
  markdownProps?: Omit<MarkdownProps, 'children'>
  /** Its words in another language. */
  labels?: Partial<MarkdownEditorLabels>
}

const inputClasses =
  'block h-full w-full resize-none bg-transparent p-5 font-mono font-normal text-caption text-ink leading-6 outline-none placeholder:text-ink-muted max-md:p-4 max-md:text-base'

const lineMarker = [markLines]

/** Replaces text as if someone typed it, so that the browser can undo it. */
const type = (textarea: HTMLTextAreaElement, { from, to, text, start, end }: MarkdownChange) => {
  textarea.focus({ preventScroll: true })
  textarea.setSelectionRange(from, to)
  // Deprecated, but still the only way to keep the browser's own undo.
  const command = text ? 'insertText' : 'delete'
  const isDone = from === to && !text ? true : document.execCommand?.(command, false, text)
  if (!isDone) {
    textarea.setRangeText(text, from, to, 'end')
    textarea.dispatchEvent(new Event('input', { bubbles: true }))
  }
  textarea.setSelectionRange(start, end)
}

/** A textarea for Markdown, with formatting buttons and a preview. */
export const MarkdownEditor = ({
  value: ownValue,
  defaultValue = '',
  onValueChange,
  view: ownView,
  defaultView = 'split',
  onViewChange,
  tools = allTools,
  height = 420,
  markdownProps,
  labels: ownLabels,
  disabled = false,
  readOnly = false,
  onKeyDown,
  onSelect,
  className,
  ...props
}: MarkdownEditorProps) => {
  const labels = { ...englishLabels, ...ownLabels }
  const isSmall = useSmallScreen()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const mirrorRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef<HTMLElement>(null)
  const syncRef = useRef<ReturnType<typeof syncPanes>>(null)

  const [keptValue, setKeptValue] = useState(defaultValue)
  const value = ownValue ?? keptValue
  // Typing stays fast in a long text: the preview may come a moment later.
  const shownValue = useDeferredValue(value)
  const [keptView, setKeptView] = useState(defaultView)
  const chosenView = ownView ?? keptView
  const view = isSmall && chosenView === 'split' ? 'write' : chosenView
  const [active, setActive] = useState<MarkdownTool[]>([])
  const canFormat = view !== 'preview' && !disabled && !readOnly

  const readCursor = () => {
    const textarea = textareaRef.current
    if (!textarea) return
    const { value, selectionStart: start, selectionEnd: end } = textarea
    const next = tools.flat().filter((tool) => hasFormat(tool, { value, start, end }))
    setActive((current) => (current.join() === next.join() ? current : next))
    syncRef.current?.showCursor()
  }

  const apply = (tool: MarkdownTool) => {
    const textarea = textareaRef.current
    if (!textarea || !canFormat) return
    const { value, selectionStart: start, selectionEnd: end } = textarea
    type(textarea, applyFormat(tool, { value, start, end }))
    readCursor()
  }

  useEffect(() => {
    const [textarea, mirror, preview] = [textareaRef.current, mirrorRef.current, previewRef.current]
    if (!textarea || !mirror || !preview) return
    const sync = syncPanes(textarea, mirror, preview)
    syncRef.current = sync
    sync.measure()
    // Lines wrap at another place when the width or the font changes.
    document.fonts?.ready.then(sync.measure)
    const observer =
      typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(sync.restore)
    observer?.observe(textarea)
    return () => {
      observer?.disconnect()
      sync.stop()
    }
  }, [])

  // biome-ignore lint/correctness/useExhaustiveDependencies: the preview has new blocks to measure
  useLayoutEffect(() => {
    const sync = syncRef.current
    if (!sync) return
    sync.measure()
    if (document.activeElement !== textareaRef.current) return
    sync.follow('write')
    sync.showCursor()
  }, [shownValue])

  // biome-ignore lint/correctness/useExhaustiveDependencies: a pane has come into view
  useLayoutEffect(() => syncRef.current?.restore(), [view])

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented || !canFormat) return
    const { currentTarget: textarea, key } = event
    const tool = shortcuts[key.toLowerCase()]
    if (tool && (event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey) {
      event.preventDefault()
      apply(tool)
      return
    }
    // While someone picks a character from a list, Enter is for that list.
    if (key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return
    const { value, selectionStart: start, selectionEnd: end } = textarea
    const change = continueLine({ value, start, end })
    if (!change) return
    event.preventDefault()
    type(textarea, change)
  }

  /** A press on a block goes to its line in the text. The keyboard goes to the text itself. */
  const editBlock = (event: MouseEvent<HTMLElement>) => {
    const textarea = textareaRef.current
    const target = event.target as Element
    const block = target.closest<HTMLElement>('[data-line]')
    if (!textarea || !block || view !== 'split' || !canFormat) return
    if (target.closest('a') || String(getSelection())) return
    const line = Number(block.dataset.line)
    const end = value
      .split('\n')
      .slice(0, line + 1)
      .join('\n').length
    textarea.focus({ preventScroll: true })
    textarea.setSelectionRange(end, end)
    syncRef.current?.showLine(lineAt(value, end), block)
    readCursor()
  }

  const button = (tool: MarkdownTool) => {
    const Icon = icons[tool]
    const shortcut = shortcutOf(tool)
    // These two add something. The others are on or off.
    const isToggle = tool !== 'link' && tool !== 'code-block'
    return (
      <Tooltip key={tool}>
        <TooltipTrigger
          render={
            <ToolbarButton
              aria-label={labels[tool]}
              aria-pressed={isToggle ? active.includes(tool) : undefined}
              aria-keyshortcuts={
                shortcut && `Control+${shortcut.toUpperCase()} Meta+${shortcut.toUpperCase()}`
              }
              disabled={!canFormat}
              // The selection has to stay in the text.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => apply(tool)}
              className="w-8 px-0 aria-pressed:ring-1 aria-pressed:ring-current/25 aria-pressed:ring-inset max-md:w-11"
            />
          }
        >
          <Icon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>
          {labels[tool]}
          {shortcut && <Kbd>Ctrl {shortcut.toUpperCase()}</Kbd>}
        </TooltipContent>
      </Tooltip>
    )
  }

  const views = (['write', 'split', 'preview'] as const).filter(
    (one) => !isSmall || one !== 'split',
  )

  return (
    <div
      className={cn(
        'w-full min-w-0 overflow-hidden rounded-card border border-line-strong bg-surface text-ink has-[textarea:focus]:outline-2 has-[textarea:focus]:outline-focus has-[textarea:disabled]:border-line has-[textarea[aria-invalid=true]]:border-danger has-[textarea:disabled]:bg-sunken',
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-x-0.5 gap-y-1.5 border-line border-b p-1.5 max-md:flex-col-reverse max-md:flex-nowrap max-md:items-stretch">
        {tools.length > 0 && (
          <Toolbar
            aria-label={labels.formatting}
            className="flex-wrap gap-0.5 border-0 bg-transparent p-0 max-md:flex-nowrap"
          >
            {tools.map((group, index) => (
              <Fragment key={group.join()}>
                {index > 0 && <ToolbarSeparator />}
                {group.map(button)}
              </Fragment>
            ))}
          </Toolbar>
        )}
        <span className="flex-1 max-md:hidden" />
        {/* A Field of its own. Otherwise the label and name of the text would be for this too. */}
        <BaseField.Root>
          <SegmentedControl
            aria-label={labels.view}
            value={view}
            onValueChange={(next) => {
              setKeptView(next as MarkdownView)
              onViewChange?.(next as MarkdownView)
            }}
          >
            {views.map((one) => (
              <SegmentedControlItem
                key={one}
                value={one}
                className={one === 'split' ? 'max-md:hidden' : ''}
              >
                {labels[one]}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </BaseField.Root>
      </div>
      <div
        className={cn('grid grid-cols-1', view === 'split' && 'md:grid-cols-2')}
        style={{ height }}
      >
        <div className={cn('relative min-h-0 overflow-hidden', view === 'preview' && 'hidden')}>
          <BaseField.Control
            // The control takes the props of an input, and hands them on to the textarea.
            {...(props as ComponentProps<typeof BaseField.Control>)}
            render={<textarea ref={textareaRef} spellCheck />}
            disabled={disabled}
            readOnly={readOnly}
            value={value}
            onValueChange={(next) => {
              setKeptValue(next)
              onValueChange?.(next)
            }}
            {...({ onKeyDown: handleKeyDown } as object)}
            onSelect={(event) => {
              onSelect?.(event as never)
              readCursor()
            }}
            className={inputClasses}
          />
          <div
            ref={mirrorRef}
            aria-hidden="true"
            className={cn(
              inputClasses,
              'wrap-break-word pointer-events-none invisible absolute top-0 left-0 h-auto whitespace-pre-wrap',
            )}
          />
        </div>
        {/* biome-ignore lint/a11y/useKeyWithClickEvents: the text itself is a Tab stop */}
        <section
          ref={previewRef}
          aria-label={labels.preview}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: it scrolls, so the keyboard has to reach it
          tabIndex={0}
          onClick={editBlock}
          className={cn(
            'relative min-h-0 overflow-y-auto border-line p-5 focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus max-md:p-4',
            view === 'write' && 'hidden',
            view === 'split' &&
              'border-l max-md:hidden [&_[data-current]:not(tr)]:rounded-[2px] [&_[data-current]:not(tr)]:shadow-[0_0_0_4px_var(--primary-subtle)] [&_[data-current]]:bg-primary-subtle',
          )}
        >
          {shownValue.trim() ? (
            <Markdown
              {...markdownProps}
              rehypePlugins={[...lineMarker, ...(markdownProps?.rehypePlugins ?? [])]}
            >
              {shownValue}
            </Markdown>
          ) : (
            <p className="font-normal text-ink-muted text-ui">{labels.nothing}</p>
          )}
        </section>
      </div>
    </div>
  )
}
