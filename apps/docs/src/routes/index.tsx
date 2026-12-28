import { createFileRoute, Link } from '@tanstack/react-router'
import { buttonVariants } from '@wolfje/luntra-ui'
import { Brand } from '@/components/Brand'
import { Search } from '@/components/Search'
import { SkipLink } from '@/components/SkipLink'
import { ThemeSwitch } from '@/components/ThemeSwitch'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <SkipLink />
      <header className="flex h-14 items-center justify-between border-line border-b px-3">
        <Brand />
        <div className="flex items-center gap-1">
          <Search />
          <ThemeSwitch />
        </div>
      </header>
      <main
        id="content"
        tabIndex={-1}
        className="mx-auto grid max-w-3xl justify-items-start gap-5 px-5 py-20 outline-none"
      >
        <h1 className="text-display">Luntra UI</h1>
        <p className="text-body text-ink-muted">
          Accessible React components for Tailwind CSS v4, built on Base UI. Copy them into your
          project or install them from npm.
        </p>
        <Link to="/docs/$" params={{ _splat: 'installation' }} className={buttonVariants()}>
          Get started
        </Link>
      </main>
    </>
  )
}
