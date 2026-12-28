import { loader } from 'fumadocs-core/source'
import { defineDocs } from 'fumadocs-mdx/macro'

const docs = defineDocs({ dir: 'content/docs' })

/** Page contents, each loaded when its page is opened. */
export const docsClient = docs.client()

/** Every page's address, title and place in the navigation. */
export const source = loader(docs.toFumadocsSource(), { baseUrl: '/docs' })
