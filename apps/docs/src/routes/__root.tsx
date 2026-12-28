import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useRouterState,
} from '@tanstack/react-router'
import { themeScript } from '@/lib/theme'
import appCss from '@/styles/app.css?url'

const RootComponent = () => {
  // 404.html is shown at other addresses, where React would expect a different page. It stays plain HTML.
  const isNotFoundFile = useRouterState({ select: (state) => state.location.pathname === '/404' })
  return (
    // The theme script adds the dark class before React starts.
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: our own script, with nothing from outside */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <HeadContent />
      </head>
      <body className="bg-canvas text-ink">
        <Outlet />
        {!isNotFoundFile && <Scripts />}
      </body>
    </html>
  )
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Luntra UI' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/svg+xml', href: `${import.meta.env.BASE_URL}favicon.svg` },
    ],
  }),
  component: RootComponent,
})
