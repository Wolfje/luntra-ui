import type { Node } from 'fumadocs-core/page-tree'
import { source } from './source'

export interface NavigationPage {
  title: string
  url: string
}

export interface NavigationGroup {
  title: string
  pages: NavigationPage[]
}

const pagesOf = (nodes: Node[]): NavigationPage[] =>
  nodes.flatMap((node) => {
    if (node.type === 'page') return [{ title: String(node.name), url: node.url }]
    if (node.type === 'folder')
      return pagesOf(node.index ? [node.index, ...node.children] : node.children)
    return []
  })

/** The docs pages in groups: one for each folder, and the guides, which are the loose pages between them. */
export const getNavigation = (): NavigationGroup[] => {
  const groups: NavigationGroup[] = []
  for (const node of source.getPageTree().children) {
    if (node.type === 'folder') {
      groups.push({ title: String(node.name), pages: pagesOf([node]) })
      continue
    }
    const last = groups.at(-1)
    if (last?.title === 'Guides') last.pages.push(...pagesOf([node]))
    else groups.push({ title: 'Guides', pages: pagesOf([node]) })
  }
  return groups.filter((group) => group.pages.length > 0)
}
