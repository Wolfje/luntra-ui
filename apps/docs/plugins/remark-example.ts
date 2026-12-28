import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { Code, Root } from 'mdast'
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
 * `<Screen name="dashboard" />` gets only the code of `examples/screen-dashboard.tsx`: the screen
 * itself has its own address.
 */
export function remarkExample() {
  return (tree: Root) => {
    const imports: MdxjsEsm[] = []

    visit(tree, 'mdxJsxFlowElement', (node: MdxJsxFlowElement) => {
      if (node.name !== 'Example' && node.name !== 'Screen') return
      const given = node.attributes.find(
        (a) => a.type === 'mdxJsxAttribute' && a.name === 'name',
      )?.value
      const name = node.name === 'Screen' ? `screen-${given}` : given
      const path = `${examples}${name}.tsx`
      if (typeof name !== 'string' || !existsSync(path)) {
        throw new Error(`<${node.name} name="${given}" /> needs the file examples/${name}.tsx`)
      }
      const code: Code = { type: 'code', lang: 'tsx', value: readFileSync(path, 'utf8').trimEnd() }
      if (node.name === 'Screen') {
        node.children = [code]
        return
      }

      const component = `Example${imports.length}`
      imports.push(importDefault(component, `@examples/${name}`))
      node.children = [
        { type: 'mdxJsxFlowElement', name: component, attributes: [], children: [] },
        code,
      ]
    })

    tree.children.unshift(...imports)
  }
}
