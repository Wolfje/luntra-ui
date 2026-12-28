import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { Root } from 'mdast'
import type { MdxJsxFlowElement } from 'mdast-util-mdx-jsx'
import type { MdxjsEsm } from 'mdast-util-mdxjs-esm'
import { visit } from 'unist-util-visit'

const examples = fileURLToPath(new URL('../examples/', import.meta.url))

function importDefault(local: string, source: string): MdxjsEsm {
  return {
    type: 'mdxjsEsm',
    value: '',
    data: {
      estree: {
        type: 'Program',
        sourceType: 'module',
        body: [
          {
            type: 'ImportDeclaration',
            specifiers: [
              { type: 'ImportDefaultSpecifier', local: { type: 'Identifier', name: local } },
            ],
            source: { type: 'Literal', value: source, raw: JSON.stringify(source) },
            attributes: [],
          },
        ],
      },
    },
  }
}

/**
 * Fills `<Example name="button-sizes" />` with the running example and its code,
 * both taken from `examples/button-sizes.tsx`, so that they can't differ.
 */
export function remarkExample() {
  return (tree: Root) => {
    const imports: MdxjsEsm[] = []

    visit(tree, 'mdxJsxFlowElement', (node: MdxJsxFlowElement) => {
      if (node.name !== 'Example') return
      const name = node.attributes.find(
        (a) => a.type === 'mdxJsxAttribute' && a.name === 'name',
      )?.value
      const path = `${examples}${name}.tsx`
      if (typeof name !== 'string' || !existsSync(path)) {
        throw new Error(`<Example name="${name}" /> needs the file examples/${name}.tsx`)
      }

      const component = `Example${imports.length}`
      imports.push(importDefault(component, `@examples/${name}`))
      node.children = [
        { type: 'mdxJsxFlowElement', name: component, attributes: [], children: [] },
        { type: 'code', lang: 'tsx', value: readFileSync(path, 'utf8').trimEnd() },
      ]
    })

    tree.children.unshift(...imports)
  }
}
