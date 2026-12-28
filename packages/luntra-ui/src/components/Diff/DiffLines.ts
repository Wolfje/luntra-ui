import { diffArrays, diffWordsWithSpace } from 'diff'

/** Text as it is, or data that is compared as JSON. `null` is for something that wasn't there. */
export type DiffValue = string | object | null

export interface DiffPart {
  text: string
  /** Whether this part of the line changed. */
  isChanged: boolean
  /** Where the part starts in its line. */
  start: number
}

export interface DiffLine {
  number: number
  parts: DiffPart[]
}

/** A line that is on both sides, or on one of them. */
export interface DiffRow {
  before?: DiffLine
  after?: DiffLine
}

/** Rows that belong together: the same on both sides, or changed. */
export interface DiffBlock {
  isChanged: boolean
  rows: DiffRow[]
}

/** Past this many changed lines, finding the smallest difference takes too long. */
const maxChangedLines = 4000
/** The same for the words of one line. */
const maxChangedWords = 200
/** Two lines with less in common than this are different lines, not one that changed. */
const minInCommon = 0.4

/** The same data gives the same text, whatever order its keys were in. */
const sortKeys = (_: string, value: unknown) =>
  value && typeof value === 'object' && !Array.isArray(value)
    ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => (a < b ? -1 : 1)))
    : value

export const toText = (value: DiffValue) => {
  if (value === null) return ''
  return typeof value === 'string' ? value : (JSON.stringify(value, sortKeys, 2) ?? '')
}

/** Windows and Unix line ends are the same here, and so is a last line with or without one. */
const toLines = (text: string) => {
  const lines = text.split(/\r?\n/)
  if (lines.at(-1) === '') lines.pop()
  return lines
}

const withoutSpace = (text: string) => text.replace(/\s+/g, '')

/** Marks the words that differ between two versions of a line. */
const compareWords = (before: string, after: string, ignoreWhitespace: boolean) => {
  const changes = diffWordsWithSpace(before, after, { maxEditLength: maxChangedWords })
  if (!changes) return undefined

  const parts: { before: DiffPart[]; after: DiffPart[] } = { before: [], after: [] }
  const length = { before: 0, after: 0 }
  let inCommon = 0
  for (const { value, added, removed } of changes) {
    if (!added && !removed) inCommon += withoutSpace(value).length
    const isChanged = (added || removed) && !(ignoreWhitespace && !value.trim())
    for (const side of ['before', 'after'] as const) {
      if (side === 'before' ? added : removed) continue
      parts[side].push({ text: value, isChanged, start: length[side] })
      length[side] += value.length
    }
  }
  const longest = Math.max(withoutSpace(before).length, withoutSpace(after).length)
  return inCommon >= longest * minInCommon ? parts : undefined
}

/** Finds the lines that were added and removed, and the words that changed in them. */
export const compare = (
  before: string,
  after: string,
  { ignoreWhitespace = false }: { ignoreWhitespace?: boolean } = {},
): DiffBlock[] => {
  const beforeLines = toLines(before)
  const afterLines = toLines(after)
  const isSame = (a: string, b: string) =>
    a === b || (ignoreWhitespace && withoutSpace(a) === withoutSpace(b))

  const changes = diffArrays(beforeLines, afterLines, {
    comparator: isSame,
    maxEditLength: maxChangedLines,
  }) ?? [
    { removed: true, added: false, value: beforeLines },
    { removed: false, added: true, value: afterLines },
  ]

  const line = (text: string, number: number): DiffLine => ({
    number,
    parts: [{ text, isChanged: false, start: 0 }],
  })
  const blocks: DiffBlock[] = []
  let beforeNumber = 1
  let afterNumber = 1
  let index = 0
  while (index < changes.length) {
    const isChanged = Boolean(changes[index]?.added || changes[index]?.removed)
    let removed = 0
    let added = 0
    // What was removed and added in one place belongs together, in whichever order it comes.
    do {
      const change = changes[index]
      if (!change) break
      if (!change.added) removed += change.value.length
      if (!change.removed) added += change.value.length
      index += 1
    } while (isChanged && (changes[index]?.added || changes[index]?.removed))

    const rows = Array.from({ length: Math.max(removed, added) }, (_, offset): DiffRow => {
      const beforeText = beforeLines[beforeNumber - 1 + offset] ?? ''
      const afterText = afterLines[afterNumber - 1 + offset] ?? ''
      const row: DiffRow = {
        ...(offset < removed && { before: line(beforeText, beforeNumber + offset) }),
        ...(offset < added && { after: line(afterText, afterNumber + offset) }),
      }
      if (!isChanged || !row.before || !row.after) return row
      const words = compareWords(beforeText, afterText, ignoreWhitespace)
      if (!words) return row
      return {
        before: { ...row.before, parts: words.before },
        after: { ...row.after, parts: words.after },
      }
    })
    blocks.push({ isChanged, rows })
    beforeNumber += removed
    afterNumber += added
  }
  return blocks
}

export interface DiffSection {
  isChanged: boolean
  rows: DiffRow[]
  /** The rows are left out until someone asks for them. */
  isHidden: boolean
}

/** Leaves out the lines that are the same, except for the ones close to a change. */
export const hideUnchanged = (blocks: DiffBlock[], context: number) =>
  blocks.flatMap(({ isChanged, rows }, index): DiffSection[] => {
    const start = index === 0 ? 0 : context
    const end = index === blocks.length - 1 ? rows.length : rows.length - context
    // A button for a single line takes as much room as the line.
    if (isChanged || end - start < 2) return [{ isChanged, rows, isHidden: false }]
    return [
      { isChanged, rows: rows.slice(0, start), isHidden: false },
      { isChanged, rows: rows.slice(start, end), isHidden: true },
      { isChanged, rows: rows.slice(end), isHidden: false },
    ].filter((section) => section.rows.length > 0)
  })
