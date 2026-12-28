import { createFileRoute } from '@tanstack/react-router'
import { createFromSource } from 'fumadocs-core/search/server'
import { source } from '@/lib/source'

const search = createFromSource(source, { language: 'english' })

/** The search index of every page. The build saves it as a file, and the browser searches in it. */
export const Route = createFileRoute('/search.json')({
  server: { handlers: { GET: () => search.staticGET() } },
})
