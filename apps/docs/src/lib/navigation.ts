import type { Item, Node } from 'fumadocs-core/page-tree'
import { sentenceCase } from './sentence-case'
import { source } from './source'

export interface NavigationPage {
  title: string
  url: string
  /** The pages below this one. */
  pages?: NavigationPage[]
}

export interface NavigationGroup {
  title: string
  pages: NavigationPage[]
}

/** Component pages are named as in code, which is hard to read in a list. */
const pageOf = ({ name, url }: Item): NavigationPage => {
  const title = String(name)
  return { title: url.startsWith('/docs/components/') ? sentenceCase(title) : title, url }
}

/** A folder inside a group is one page, with the others of the folder below it. */
const pagesOf = (nodes: Node[]): NavigationPage[] =>
  nodes.flatMap((node) => {
    if (node.type === 'page') return [pageOf(node)]
    if (node.type !== 'folder') return []
    const pages = pagesOf(node.children)
    return node.index ? [{ ...pageOf(node.index), pages }] : pages
  })

/** The docs pages in groups: one for each folder, and the guides, which are the loose pages between them. */
export const getNavigation = (): NavigationGroup[] => {
  const groups: NavigationGroup[] = []
  for (const node of source.getPageTree().children) {
    if (node.type === 'folder') {
      const index = node.index ? [pageOf(node.index)] : []
      const pages = pagesOf(node.children)
      // The files sort `alert-dialog` before `alert`.
      if (node.name === 'Components') pages.sort((a, b) => a.title.localeCompare(b.title, 'en'))
      groups.push({ title: String(node.name), pages: [...index, ...pages] })
      continue
    }
    const last = groups.at(-1)
    if (last?.title === 'Guides') last.pages.push(...pagesOf([node]))
    else groups.push({ title: 'Guides', pages: pagesOf([node]) })
  }
  return groups.filter((group) => group.pages.length > 0)
}
