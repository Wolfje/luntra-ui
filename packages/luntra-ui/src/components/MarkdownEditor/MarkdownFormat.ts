/** The text of a textarea with what is selected in it. */
export interface MarkdownSelection {
  value: string
  start: number
  end: number
}

/** Text to put in place of a part of the value, and what to select after that. */
export interface MarkdownChange {
  from: number
  to: number
  text: string
  start: number
  end: number
}

const inlineFormats = {
  bold: { mark: '**', find: /\*\*(.+?)\*\*/g },
  italic: { mark: '_', find: /(?<!\w)_(.+?)_(?!\w)/g },
  strikethrough: { mark: '~~', find: /~~(.+?)~~/g },
  code: { mark: '`', find: /`([^`]+)`/g },
}

const blockFormats = {
  'heading-1': { mark: () => '# ', find: /^# / },
  'heading-2': { mark: () => '## ', find: /^## / },
  'heading-3': { mark: () => '### ', find: /^### / },
  'bulleted-list': { mark: () => '- ', find: /^\s*[-*] (?!\[[ xX]\] )/ },
  'numbered-list': { mark: (index: number) => `${index + 1}. `, find: /^\s*\d+\. / },
  'task-list': { mark: () => '- [ ] ', find: /^\s*[-*] \[[ xX]\] / },
  quote: { mark: () => '> ', find: /^> ?/ },
}

type InlineFormat = keyof typeof inlineFormats
type BlockFormat = keyof typeof blockFormats

export type MarkdownTool = InlineFormat | BlockFormat | 'link' | 'code-block'

const isInline = (tool: MarkdownTool): tool is InlineFormat => tool in inlineFormats
const isBlock = (tool: MarkdownTool): tool is BlockFormat => tool in blockFormats

/** What a line starts with, whichever format it has now. */
const prefix = /^(\s*)(#{1,6} |[-*] \[[ xX]\] |[-*] |\d+\. |> ?)?/
const prefixOf = (line: string) => {
  const [all = '', indent = ''] = line.match(prefix) ?? []
  return { all, indent }
}

/** The whole lines that the selection touches. */
const linesOf = ({ value, start, end }: MarkdownSelection) => {
  const from = value.lastIndexOf('\n', start - 1) + 1
  // A selection that ends after a line break doesn't touch the next line.
  const last = end > start && value[end - 1] === '\n' ? end - 1 : end
  const next = value.indexOf('\n', Math.max(from, last))
  const to = next < 0 ? value.length : next
  return { from, to, text: value.slice(from, to) }
}

/** The formatted text around the cursor or selection. */
const inlineAround = (format: InlineFormat, selection: MarkdownSelection) => {
  const { from, text } = linesOf(selection)
  if (text.includes('\n')) return null
  const [start, end] = [selection.start - from, selection.end - from]
  for (const match of text.matchAll(inlineFormats[format].find)) {
    const [opens, closes] = [match.index, match.index + match[0].length]
    const isBeside = start === end && (start === opens || start === closes)
    if (start >= opens && end <= closes && !isBeside)
      return { from: from + opens, to: from + closes, inner: match[1] ?? '' }
  }
  return null
}

const hasBlock = (format: BlockFormat, selection: MarkdownSelection) => {
  const lines = linesOf(selection)
    .text.split('\n')
    .filter((line) => line.trim())
  return lines.length > 0 && lines.every((line) => blockFormats[format].find.test(line))
}

/** Whether the text at the cursor has a format. */
export const hasFormat = (tool: MarkdownTool, selection: MarkdownSelection) => {
  if (isInline(tool)) return inlineAround(tool, selection) !== null
  return isBlock(tool) && hasBlock(tool, selection)
}

const formatInline = (format: InlineFormat, selection: MarkdownSelection): MarkdownChange => {
  const { value } = selection
  const { mark } = inlineFormats[format]
  const size = mark.length
  const around = inlineAround(format, selection)
  if (around) {
    const { from, to, inner } = around
    const inside = (place: number) => Math.min(from + inner.length, Math.max(from, place - size))
    return { from, to, text: inner, start: inside(selection.start), end: inside(selection.end) }
  }

  let { start, end } = selection
  // Marks next to a space don't count in Markdown.
  while (start < end && /\s/.test(value[start] ?? '')) start += 1
  while (end > start && /\s/.test(value[end - 1] ?? '')) end -= 1
  // Pressed twice without typing anything in between.
  if (
    start === end &&
    value.slice(start - size, start) === mark &&
    value.slice(start, start + size) === mark
  )
    return {
      from: start - size,
      to: start + size,
      text: '',
      start: start - size,
      end: start - size,
    }

  const text = value.slice(start, end)
  if (!text.includes('\n'))
    return {
      from: start,
      to: end,
      text: mark + text + mark,
      start: start + size,
      end: end + size,
    }
  // Marks don't reach over lines, so each line gets its own.
  const marked = text
    .split('\n')
    .map((line) => {
      const { all } = prefixOf(line)
      return line.length > all.length ? all + mark + line.slice(all.length) + mark : line
    })
    .join('\n')
  return { from: start, to: end, text: marked, start, end: start + marked.length }
}

const formatBlock = (format: BlockFormat, selection: MarkdownSelection): MarkdownChange => {
  const { from, to, text } = linesOf(selection)
  const isOn = hasBlock(format, selection)
  const isList = format.endsWith('-list')
  const lines = text.split('\n')
  let index = 0
  let shift = 0
  const formatted = lines
    .map((line) => {
      if (!line.trim() && lines.length > 1) return line
      const { all, indent } = prefixOf(line)
      const start = (isList ? indent : '') + (isOn ? '' : blockFormats[format].mark(index))
      index += 1
      shift = start.length - all.length
      return start + line.slice(all.length)
    })
    .join('\n')
  if (selection.start !== selection.end)
    return { from, to, text: formatted, start: from, end: from + formatted.length }
  const place = Math.max(from, selection.start + shift)
  return { from, to, text: formatted, start: place, end: place }
}

/** Turns a format on, or off where the text has it already. */
export const applyFormat = (tool: MarkdownTool, selection: MarkdownSelection): MarkdownChange => {
  if (isInline(tool)) return formatInline(tool, selection)
  if (isBlock(tool)) return formatBlock(tool, selection)

  if (tool === 'link') {
    const { value, start, end } = selection
    const label = value.slice(start, end)
    const text = `[${label || 'link text'}](https://)`
    const place = label
      ? // The address is what is missing.
        { start: start + label.length + 3, end: start + text.length - 1 }
      : { start: start + 1, end: start + 1 + 'link text'.length }
    return { from: start, to: end, text, ...place }
  }

  const { from, to, text } = linesOf(selection)
  return {
    from,
    to,
    text: `\`\`\`\n${text}\n\`\`\``,
    start: from + 4,
    end: from + 4 + text.length,
  }
}

/** Enter carries a list or a quote on to the next line, and ends it on an empty one. */
export const continueLine = ({ value, start, end }: MarkdownSelection): MarkdownChange | null => {
  if (start !== end) return null
  const from = value.lastIndexOf('\n', start - 1) + 1
  const match = value.slice(from, start).match(/^(\s*)([-*] \[[ xX]\] |[-*] |(\d+)\. |> )(.*)$/)
  if (!match) return null
  const [, indent = '', mark = '', number, text] = match
  const isEmpty = !text && !value.slice(start).split('\n')[0]
  if (isEmpty) return { from, to: start, text: '', start: from, end: from }
  const next = `\n${indent}${number ? `${Number(number) + 1}. ` : mark.replace(/\[[xX]\]/, '[ ]')}`
  return {
    from: start,
    to: start,
    text: next,
    start: start + next.length,
    end: start + next.length,
  }
}
