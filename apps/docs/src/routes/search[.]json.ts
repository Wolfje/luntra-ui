import { createFileRoute } from '@tanstack/react-router'
import { createFromSource } from 'fumadocs-core/search/server'
import { source } from '@/lib/source'

const search = createFromSource(source, {
  language: 'english',
  buildIndex: async (page) => {
    const { title, description, structuredData } = page.data
    // People also search for the name in code, such as `AlertDialog`. The results leave it out.
    const name = page.slugs.at(-1) ?? ''
    return {
      id: page.url,
      url: page.url,
      title: name.includes('-') ? `${title} (${name.replaceAll('-', '')})` : title,
      description,
      structuredData:
        typeof structuredData === 'function' ? await structuredData() : structuredData,
    }
  },
})

/** The search index of every page. The build saves it as a file, and the browser searches in it. */
export const Route = createFileRoute('/search.json')({
  server: { handlers: { GET: () => search.staticGET() } },
})
