/** A line of the text, counted from 0, and its height in a pane. */
type Mark = [line: number, top: number]

interface Place {
  line: number
  /** From 0 at the top of the scroll bar to 1 at the bottom. */
  part: number
}

type Pane = 'write' | 'preview'

/** Says which line of the text each block of the preview comes from. */
export const markLines = () => (tree: unknown) => {
  const blocks = /^(h[1-6]|p|li|blockquote|pre|tr|hr)$/
  interface Node {
    tagName?: string
    properties?: Record<string, unknown>
    position?: { start: { line: number } }
    children?: Node[]
  }
  const walk = (node: Node) => {
    if (node.tagName && blocks.test(node.tagName) && node.position)
      node.properties = { ...node.properties, 'data-line': node.position.start.line - 1 }
    node.children?.forEach(walk)
  }
  walk(tree as Node)
}

/** Finds a value between two marks, from the line to the height or the other way around. */
const between = (marks: Mark[], value: number, from: 0 | 1, to: 0 | 1) => {
  let index = 1
  while (index < marks.length - 1 && (marks[index]?.[from] ?? 0) < value) index += 1
  const [before, after] = [marks[index - 1], marks[index]]
  if (!before || !after) return 0
  const span = after[from] - before[from]
  return span === 0
    ? before[to]
    : before[to] + ((value - before[from]) / span) * (after[to] - before[to])
}

export const lineAt = (value: string, place: number) => value.slice(0, place).split('\n').length - 1

/**
 * Keeps the text and its preview at the same place. A line has another height on each side, so it
 * measures both: the preview from its blocks, the text from a hidden copy with one element a line.
 */
export const syncPanes = (
  textarea: HTMLTextAreaElement,
  mirror: HTMLElement,
  preview: HTMLElement,
) => {
  let textMarks: Mark[] = []
  let previewMarks: Mark[] = []
  let place: Place = { line: 0, part: 0 }
  // The pane that someone scrolls. The other one follows, and must not answer.
  let driver: Pane | null = 'write'

  const blocks = () => [...preview.querySelectorAll<HTMLElement>('[data-line]')]
  const lineOf = (block: HTMLElement) => Number(block.dataset.line)

  const measure = () => {
    if (textarea.clientWidth) {
      mirror.style.width = `${textarea.clientWidth}px`
      mirror.replaceChildren(
        ...textarea.value.split('\n').map((line) => {
          const copy = document.createElement('div')
          // An empty line has a height too.
          copy.textContent = line || '\u200b'
          return copy
        }),
      )
      textMarks = [...mirror.children].map((copy, line) => [
        line,
        line === 0 ? 0 : (copy as HTMLElement).offsetTop,
      ])
      textMarks.push([textMarks.length, textarea.scrollHeight])
    }
    if (preview.clientHeight) {
      const top = preview.getBoundingClientRect().top - preview.scrollTop
      previewMarks = [[0, 0]]
      for (const block of blocks()) {
        const mark: Mark = [lineOf(block), block.getBoundingClientRect().top - top]
        const last = previewMarks.at(-1) ?? [0, 0]
        if (mark[0] > last[0] && mark[1] > last[1]) previewMarks.push(mark)
      }
      previewMarks.push([textarea.value.split('\n').length, preview.scrollHeight])
    }
  }

  // The point that matches slides from the top edge to the bottom edge, so that both panes
  // start and end together.
  const read = (pane: HTMLElement, marks: Mark[]): Place => {
    const room = pane.scrollHeight - pane.clientHeight
    const part = room > 0 ? Math.min(1, pane.scrollTop / room) : 0
    return { line: between(marks, pane.scrollTop + part * pane.clientHeight, 1, 0), part }
  }
  const put = (pane: HTMLElement, marks: Mark[]) => {
    if (marks.length && pane.clientHeight)
      pane.scrollTop = between(marks, place.line, 0, 1) - place.part * pane.clientHeight
  }

  const follow = (pane: Pane) => {
    if (driver !== pane) return
    place = pane === 'write' ? read(textarea, textMarks) : read(preview, previewMarks)
    if (pane === 'write') put(preview, previewMarks)
    else put(textarea, textMarks)
  }

  /** After a pane has come into view or has another size. */
  const restore = () => {
    driver = null
    measure()
    put(textarea, textMarks)
    put(preview, previewMarks)
  }

  /** Marks the block of the preview that has the cursor, and brings it into view. */
  const showCursor = () => {
    const line = lineAt(textarea.value, textarea.selectionStart)
    let current: HTMLElement | undefined
    for (const block of blocks()) {
      delete block.dataset.current
      if (lineOf(block) <= line) current = block
    }
    if (!current || !textarea.value.split('\n')[line]?.trim()) return
    current.dataset.current = ''
    if (!preview.clientHeight) return
    const [block, box] = [current.getBoundingClientRect(), preview.getBoundingClientRect()]
    if (block.top >= box.top && block.bottom <= box.bottom) return
    // Beside its line in the text, as far as there is room.
    const beside = (textMarks[line]?.[1] ?? 0) - textarea.scrollTop
    const lowest = preview.clientHeight - block.height - 16
    preview.scrollTop += block.top - box.top - Math.max(16, Math.min(lowest, beside))
  }

  /** Brings a line of the text beside the block that someone pressed. */
  const showLine = (line: number, block: HTMLElement) => {
    driver = null
    const top = textMarks[line]?.[1] ?? 0
    if (top >= textarea.scrollTop && top + 24 <= textarea.scrollTop + textarea.clientHeight) return
    const { top: blockTop } = block.getBoundingClientRect()
    textarea.scrollTop = top - (blockTop - preview.getBoundingClientRect().top)
  }

  const listeners = new AbortController()
  const { signal } = listeners
  const panes: [Pane, HTMLElement][] = [
    ['write', textarea],
    ['preview', preview],
  ]
  for (const [name, pane] of panes) {
    const drive = () => {
      driver = name
    }
    for (const event of ['pointerdown', 'wheel', 'touchstart', 'keydown', 'focusin'])
      pane.addEventListener(event, drive, { passive: true, signal })
    pane.addEventListener('scroll', () => follow(name), { passive: true, signal })
  }

  return {
    measure,
    follow,
    restore,
    showCursor,
    showLine,
    stop: () => listeners.abort(),
  }
}
