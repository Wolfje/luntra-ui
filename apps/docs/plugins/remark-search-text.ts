import type { Nodes, Root } from 'mdast'
import type { MdxJsxFlowElement } from 'mdast-util-mdx-jsx'
import { visit } from 'unist-util-visit'

/** The words that the page itself has in a node, without what other plugins added to it. */
const textOf = (node: Nodes): string => {
  if (!node.position) return ''
  if ('value' in node) return node.value
  return 'children' in node ? node.children.map((child) => textOf(child)).join('') : ''
}

/**
 * Decides what search finds in a component on a page, such as `<Role name="ink">Text</Role>`:
 * its name and text. Without this, search would show the code itself.
 */
export function remarkSearchText() {
  return (tree: Root) => {
    visit(tree, 'mdxJsxFlowElement', (node: MdxJsxFlowElement) => {
      // One that spans several lines holds other content, which search reads by itself.
      const { start, end } = node.position ?? {}
      if (!start || !end || start.line !== end.line) return
      const name = node.attributes.find(
        (a) => a.type === 'mdxJsxAttribute' && a.name === 'name',
      )?.value
      const text = node.children.map((child) => textOf(child)).join('')
      const content = text && typeof name === 'string' ? `${name}: ${text}` : text
      const structuredData = { headings: [], contents: content ? [{ content }] : [] }
      Object.assign(node, { data: { ...node.data, structuredData } })
    })
  }
}
