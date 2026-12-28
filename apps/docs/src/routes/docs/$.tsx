import { createFileRoute, notFound } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { staticFunctionMiddleware } from '@tanstack/start-static-server-functions'
import { Suspense, use } from 'react'
import { mdxComponents } from '@/components/mdx'
import { docsClient, source } from '@/lib/source'

const findPage = createServerFn({ method: 'GET' })
  .validator((slugs: string[]) => slugs)
  .middleware([staticFunctionMiddleware])
  .handler(async ({ data: slugs }) => {
    const page = source.getPage(slugs)
    if (!page) throw notFound()
    const { title, description } = page.data
    return { path: page.path, title, description }
  })

export const Route = createFileRoute('/docs/$')({
  loader: async ({ params }) => {
    const page = await findPage({ data: params._splat?.split('/').filter(Boolean) ?? [] })
    await docsClient.getPage(page.path)?.preload()
    return page
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} | Luntra UI` },
          { name: 'description', content: loaderData.description },
        ]
      : [],
  }),
  component: DocsPage,
})

function DocsPage() {
  const { path, title, description } = Route.useLoaderData()
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <h1 className="text-title">{title}</h1>
      <p className="mt-2 text-body text-ink-muted">{description}</p>
      <Suspense>
        <Content path={path} />
      </Suspense>
    </main>
  )
}

function Content({ path }: { path: string }) {
  const page = docsClient.getPage(path)
  if (!page) throw new Error(`No docs page at ${path}`)
  use(page.load())
  const Body = page.body
  return <Body components={mdxComponents} />
}
