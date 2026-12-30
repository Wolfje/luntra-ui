import { createFileRoute, getRouteApi, notFound } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { staticFunctionMiddleware } from '@tanstack/start-static-server-functions'
import { use } from 'react'
import { mdxComponents } from '@/components/mdx'
import { PageLinks } from '@/components/PageLinks'
import { TableOfContents } from '@/components/TableOfContents'
import { pageMeta } from '@/lib/page-meta'
import { docsClient, source } from '@/lib/source'

const findPage = createServerFn({ method: 'GET' })
  .validator((slugs: string[]) => slugs)
  .middleware([staticFunctionMiddleware])
  .handler(async ({ data: slugs }) => {
    const page = source.getPage(slugs)
    if (!page) throw notFound()
    const { title, description } = page.data
    return { path: page.path, url: page.url, title, description }
  })

const docsRoute = getRouteApi('/_docs')

const DocsPage = () => {
  const { path, url, title, description } = Route.useLoaderData()
  const { navigation } = docsRoute.useLoaderData()
  const page = docsClient.getPage(path)
  if (!page) throw new Error(`No docs page at ${path}`)
  const { body: Body, toc } = use(page.load())
  return (
    <div className="mx-auto flex w-full max-w-6xl gap-12 px-5 py-12">
      <main id="content" tabIndex={-1} className="mx-auto w-full min-w-0 max-w-3xl outline-none">
        <h1 className="text-title">{title}</h1>
        <p className="mt-2 text-body text-ink-muted">{description}</p>
        <Body components={mdxComponents} />
        <PageLinks navigation={navigation} url={url} />
      </main>
      <div className="w-52 shrink-0 max-xl:hidden">
        <div className="sticky top-26 max-h-[calc(100dvh-8rem)] overflow-y-auto">
          {/* The first level is the title of an included file. */}
          <TableOfContents items={toc.filter((item) => item.depth > 1)} />
        </div>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/_docs/docs/$')({
  loader: async ({ params }) => {
    const page = await findPage({ data: params._splat?.split('/').filter(Boolean) ?? [] })
    await docsClient.getPage(page.path)?.preload()
    return page
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? pageMeta({
          title: loaderData.title,
          description: loaderData.description ?? '',
          path: loaderData.url,
        })
      : [],
  }),
  component: DocsPage,
})
