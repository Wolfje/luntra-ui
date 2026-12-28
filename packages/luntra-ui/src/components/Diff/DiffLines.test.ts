import { expect, test } from 'vitest'
import { compare, type DiffLine, hideUnchanged, toText } from './DiffLines'

/** Writes a line as `3 a [b] c`, with its changed words in brackets. */
const write = (line?: DiffLine) =>
  line &&
  `${line.number} ${line.parts.map((part) => (part.isChanged ? `[${part.text}]` : part.text)).join('')}`

const changes = (...input: Parameters<typeof compare>) =>
  compare(...input)
    .filter((block) => block.isChanged)
    .flatMap(({ rows }) => rows.map(({ before, after }) => [write(before), write(after)]))

test('finds the lines that were added and removed', () => {
  expect(changes('a\nb\nc', 'a\nc\nd')).toEqual([
    ['2 b', undefined],
    [undefined, '3 d'],
  ])
})

test('marks the words that changed in a line', () => {
  expect(changes('"port": 3000,', '"port": 8080,')).toEqual([
    ['1 "port": [3000],', '1 "port": [8080],'],
  ])
})

test('does not mark words in a line that became another line', () => {
  expect(changes('one two three', 'something else')).toEqual([
    ['1 one two three', '1 something else'],
  ])
})

test('line ends of Windows and at the end of a file are not a change', () => {
  expect(changes('a\r\nb\r\n', 'a\nb')).toEqual([])
})

test('sees something that is new, and something that is gone', () => {
  expect(changes(toText(null), 'a')).toEqual([[undefined, '1 a']])
  expect(changes('a', '')).toEqual([['1 a', undefined]])
  expect(compare('', '')).toEqual([])
})

test('can leave out changes in spaces', () => {
  expect(changes('  a = 1', 'a = 1')).toHaveLength(1)
  expect(changes('  a = 1', 'a = 1', { ignoreWhitespace: true })).toEqual([])
  expect(changes('if  (a) one', 'if (a) two', { ignoreWhitespace: true })).toEqual([
    ['1 if  (a) [one]', '1 if (a) [two]'],
  ])
})

test('the order of keys in data is not a change, and the order in a list is', () => {
  expect(toText({ b: 1, a: { d: 1, c: 2 } })).toBe(toText({ a: { c: 2, d: 1 }, b: 1 }))
  expect(toText([1, 2])).not.toBe(toText([2, 1]))
  expect(toText({ on: new Date(0) })).toContain('1970-01-01')
})

test('hides what is the same, but not close to a change or for a single line', () => {
  const lines = Array.from({ length: 20 }, (_, index) => `line ${index}`)
  const after = lines.with(10, 'other')
  const sections = (context: number) =>
    hideUnchanged(compare(lines.join('\n'), after.join('\n')), context).map(
      ({ isHidden, rows }) => `${isHidden ? 'hides' : 'shows'} ${rows.length}`,
    )
  expect(sections(3)).toEqual(['hides 7', 'shows 3', 'shows 1', 'shows 3', 'hides 6'])
  expect(sections(0)).toEqual(['hides 10', 'shows 1', 'hides 9'])
  expect(sections(9)).toEqual(['shows 10', 'shows 1', 'shows 9'])
  expect(sections(Number.POSITIVE_INFINITY)).toEqual(['shows 10', 'shows 1', 'shows 9'])
})

test('gives up on the smallest difference when nearly everything changed', () => {
  const text = (word: string) =>
    Array.from({ length: 6000 }, (_, index) => `${word} ${index}`).join('\n')
  const [block, ...others] = compare(text('one'), text('two'))
  expect(block?.rows).toHaveLength(6000)
  expect(others).toEqual([])
})
