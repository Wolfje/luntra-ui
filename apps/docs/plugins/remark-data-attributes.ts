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
  const file = component === 'radio' ? 'radio-group' : component
  const docs = read(`node_modules/@base-ui/react/docs/react/components/${file}.md`)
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
  const others = [...source.matchAll(/import \{([^}]*)\} from '\.\.\/(\w+)\//g)].map(
    ([, names = '', other = '']) => ({ names: names.split(/[\s,]+/), other }),
  )
  const parts = source.split(/^(?=(?:export )?const [A-Z]\w* = \()/m).flatMap((code) => {
    const [, exported, part] = code.match(/^(export )?const (\w+)/) ?? []
    return part ? [{ part, isExported: exported !== undefined, code }] : []
  })

  /** Follows a part to the Base UI parts it renders. It can be another on small screens. */
  const attributesOf = (code: string): DataAttribute[] | undefined => {
    const rendered = [...code.matchAll(/<(\w+)(?:\.(\w+))?\s+\{\.\.\.props\}/g)].flatMap(
      ([, name = '', member]) => {
        const base = modules.get(name)
        if (base) return [baseAttributes(base.module, member ?? base.original)]
        const local = parts.find(({ part }) => part === name)
        // Some parts are made of another component's part, such as AlertDialogTitle of DialogTitle.
        const other = others.find(({ names }) => names.includes(name))?.other
        const found = local
          ? attributesOf(local.code)
          : other && dataAttributes(other).find(({ part }) => part === name)?.attributes
        return found ? [found] : []
      },
    )
    if (rendered.length === 0) return undefined
    return [...new Map(rendered.flat().map((attribute) => [attribute.name, attribute])).values()]
  }
  return parts.flatMap(({ part, isExported, code }) => {
    const attributes = isExported && attributesOf(code)
    return attributes ? [{ part, attributes }] : []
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
