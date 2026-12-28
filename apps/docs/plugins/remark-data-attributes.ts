import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { PhrasingContent, Root, Table, TableRow } from 'mdast'
import type { MdxJsxFlowElement } from 'mdast-util-mdx-jsx'
import { visit } from 'unist-util-visit'

const libraryRoot = join(import.meta.dirname, '../../../packages/luntra-ui')
const read = (path: string) => readFileSync(join(libraryRoot, path), 'utf8')

interface DataAttribute {
  name: string
  /** The values it can have. Empty when it is only there or not. */
  values: string[]
  description: string
}

/** What Base UI's own docs, which come with the package, say about one of its parts. */
function baseAttributes(component: string, part: string): DataAttribute[] {
  const docs = read(`node_modules/@base-ui/react/docs/react/components/${component}.md`)
  const [, section = ''] = docs.split(`**${part} Data Attributes:**\n`)
  const [table = ''] = section.trimStart().split('\n\n')
  return [...table.matchAll(/^\| (data-[\w-]+) +\| (.*?) +\| (.*?) +\|$/gm)].map(
    ([, name = '', type = '', description = '']) => ({
      name,
      values: [...type.matchAll(/'([\w-]+)'/g)].map(([, value = '']) => value),
      // Base UI words the same state in two ways, and uses its own part names.
      description: description
        .replace(/in an? ((?:in)?valid) state/, '$1')
        .replace('when wrapped in Field.Root', 'inside a Field'),
    }),
  )
}

/** Each part of a component whose props go to a Base UI part, with that part's attributes. */
export function dataAttributes(component: string): { part: string; attributes: DataAttribute[] }[] {
  const source = read(`src/components/${component}/${component}.tsx`)
  const modules = new Map(
    [...source.matchAll(/import \{ (\w+) as (\w+) \} from '@base-ui\/react\/([\w-]+)'/g)].map(
      ([, original = '', local = '', module = '']) => [local, { original, module }],
    ),
  )
  return source.split(/^export const (?=[A-Z]\w* = \()/m).flatMap((code) => {
    const target = code.match(/<(\w+)(?:\.(\w+))?\s+\{\.\.\.props\}/)
    const base = modules.get(target?.[1] ?? '')
    const part = code.match(/^\w+/)?.[0] ?? ''
    if (!base) {
      // Some parts are made of another component's part, such as AlertDialogTitle of DialogTitle.
      const other = [...source.matchAll(/import \{([^}]*)\} from '\.\.\/(\w+)\//g)].find(
        ([, names]) => names?.split(/[\s,]+/).includes(target?.[1] ?? ''),
      )?.[2]
      const inherited = other && dataAttributes(other).find((entry) => entry.part === target?.[1])
      return inherited ? [{ ...inherited, part }] : []
    }
    return [{ part, attributes: baseAttributes(base.module, target?.[2] ?? base.original) }]
  })
}

const text = (value: string): PhrasingContent => ({ type: 'text', value })
const code = (value: string): PhrasingContent => ({ type: 'inlineCode', value })
const list = (values: string[]) =>
  values.flatMap((value, index) => (index ? [text(', '), code(value)] : [code(value)]))
const row = (...cells: PhrasingContent[][]): TableRow => ({
  type: 'tableRow',
  children: cells.map((children) => ({ type: 'tableCell', children })),
})

/**
 * Fills `<DataAttributes name="Dialog" />` with a table of the data attributes that Base UI
 * sets on the component's parts. Parts that share an attribute share a row.
 */
export function remarkDataAttributes() {
  return (tree: Root) => {
    visit(tree, 'mdxJsxFlowElement', (node: MdxJsxFlowElement) => {
      if (node.name !== 'DataAttributes') return
      const name = node.attributes.find(
        (a) => a.type === 'mdxJsxAttribute' && a.name === 'name',
      )?.value
      if (typeof name !== 'string') throw new Error('<DataAttributes /> needs a name')

      const rows = new Map<string, DataAttribute & { parts: string[] }>()
      for (const { part, attributes } of dataAttributes(name)) {
        for (const attribute of attributes) {
          const key = `${attribute.name} ${attribute.description}`
          const shared = rows.get(key)
          if (shared) shared.parts.push(part)
          else rows.set(key, { ...attribute, parts: [part] })
        }
      }
      if (rows.size === 0) throw new Error(`Found no data attributes for ${name}`)

      const table: Table = {
        type: 'table',
        children: [
          row([text('Attribute')], [text('On')], [text('Meaning')]),
          ...[...rows.values()].map(({ name: attribute, parts, values, description }) =>
            row(
              [code(attribute)],
              list(parts),
              values.length
                ? [text(`${description} One of `), ...list(values), text('.')]
                : [text(description)],
            ),
          ),
        ],
      }
      node.children = [table]
    })
  }
}
