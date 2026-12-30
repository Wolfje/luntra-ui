import { createFileRoute, Link } from '@tanstack/react-router'
import { buttonVariants, Link as TextLink } from 'luntra-ui'
import { Brand } from '@/components/Brand'
import { Command } from '@/components/Command'
import { LightAndDark } from '@/components/LightAndDark'
import { Search } from '@/components/Search'
import { SkipLink } from '@/components/SkipLink'
import { ThemeSwitch } from '@/components/ThemeSwitch'
import { loadComponents } from '@/lib/load-components'
import { pageMeta } from '@/lib/page-meta'

const reasons = [
  {
    title: 'Works for everyone',
    text: 'Every component works with a keyboard and has the names and roles that screen readers need.',
  },
  {
    title: 'Light and dark from one set of colours',
    text: 'You use roles, such as canvas and ink. Each has a value for light and one for dark.',
  },
  {
    title: 'Made for thumbs too',
    text: 'On phones controls grow, dialogs and menus open as sheets, and tables become lists.',
  },
  {
    title: 'Yours to change',
    text: 'Copy a component into your project and edit it, or install the package and get the updates.',
  },
]

const Home = () => {
  const groups = Route.useLoaderData()
  const count = groups.flatMap((group) => group.components).length
  return (
    <>
      <SkipLink />
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-line border-b bg-canvas px-3">
        <Brand />
        <div className="flex items-center gap-1">
          <Search />
          <ThemeSwitch />
        </div>
      </header>
      <main id="content" tabIndex={-1} className="pb-24 outline-none">
        <div className="mx-auto grid max-w-6xl grid-cols-1 justify-items-start gap-5 px-5 py-20 max-md:py-12">
          <h1 className="text-display">Luntra UI</h1>
          <p className="max-w-2xl text-body text-ink-muted">
            {count} accessible React components for Tailwind CSS v4, built on Base UI. Copy them
            into your project or install them from npm.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/docs/$" params={{ _splat: 'installation' }} className={buttonVariants()}>
              Get started
            </Link>
            <Link
              to="/docs/$"
              params={{ _splat: 'components' }}
              className={buttonVariants({ variant: 'outline' })}
            >
              See all components
            </Link>
          </div>
        </div>
        <LightAndDark />
        <div className="mx-auto max-w-6xl px-5">
          <ul className="mt-16 grid grid-cols-4 gap-8 max-lg:grid-cols-2 max-md:grid-cols-1">
            {reasons.map(({ title, text }) => (
              <li key={title}>
                <h2 className="font-semibold text-body">{title}</h2>
                <p className="mt-1 text-body text-ink-muted">{text}</p>
              </li>
            ))}
          </ul>
          <section aria-labelledby="start" className="mt-20 max-w-2xl">
            <h2 id="start" className="text-title">
              Add your first component
            </h2>
            <p className="mt-2 text-body text-ink-muted">
              <TextLink render={<Link to="/docs/$" params={{ _splat: 'installation/registry' }} />}>
                Set up your app
              </TextLink>{' '}
              once, and this adds Setup and Button to it. There is a{' '}
              <TextLink render={<Link to="/docs/$" params={{ _splat: 'installation/package' }} />}>
                package
              </TextLink>{' '}
              too.
            </p>
            <Command action="run">shadcn@latest add @luntra-ui/setup @luntra-ui/button</Command>
          </section>
          <section aria-labelledby="components" className="mt-20">
            <h2 id="components" className="text-title">
              Components
            </h2>
            <div className="mt-6 columns-4 gap-8 max-lg:columns-3 max-md:columns-2">
              {groups.map(({ title, components }) => (
                <div key={title} className="break-inside-avoid pb-8">
                  <h3 className="font-semibold text-body">{title}</h3>
                  <ul className="mt-2 grid gap-1 max-md:gap-0">
                    {components.map(({ title: name, url }) => (
                      <li key={url}>
                        <TextLink
                          render={<Link to={url} />}
                          className="text-ui no-underline hover:underline max-md:block max-md:py-2.5"
                        >
                          {name}
                        </TextLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

export const Route = createFileRoute('/')({
  loader: () => loadComponents(),
  staleTime: Number.POSITIVE_INFINITY,
  head: () => ({
    meta: pageMeta({
      title: 'Luntra UI',
      description:
        'Accessible React components for Tailwind CSS v4, built on Base UI. Copy them into your project or install them from npm.',
      path: '/',
    }),
  }),
  component: Home,
})
