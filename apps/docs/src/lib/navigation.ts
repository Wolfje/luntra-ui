import type { Folder, Node } from 'fumadocs-core/page-tree'
import { source } from './source'

export interface NavigationPage {
  title: string
  url: string
}

export interface NavigationGroup {
  title: string
  pages: NavigationPage[]
}

function pagesOf(nodes: Node[]): NavigationPage[] {
  return nodes.flatMap((node) => {
    if (node.type === 'page') return [{ title: String(node.name), url: node.url }]
    if (node.type === 'folder')
      return pagesOf(node.index ? [node.index, ...node.children] : node.children)
    return []
  })
}

/** The docs pages in groups: the loose pages first, then one group for each folder. */
export function getNavigation(): NavigationGroup[] {
  const { children } = source.getPageTree()
  const folders = children.filter((node): node is Folder => node.type === 'folder')
  return [
    { title: 'Get started', pages: pagesOf(children.filter((node) => node.type === 'page')) },
    ...folders.map((folder) => ({ title: String(folder.name), pages: pagesOf([folder]) })),
  ].filter((group) => group.pages.length > 0)
}
