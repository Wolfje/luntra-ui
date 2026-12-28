import { createFileRoute, Link } from '@tanstack/react-router'
import { buttonVariants } from '@wolfje/luntra-ui'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <main className="mx-auto grid max-w-3xl justify-items-start gap-5 px-5 py-20">
      <h1 className="text-display">Luntra UI</h1>
      <p className="text-body text-ink-muted">
        Accessible React components for Tailwind CSS v4, built on Base UI. Copy them into your
        project or install them from npm.
      </p>
      <Link to="/docs/$" params={{ _splat: 'components/button' }} className={buttonVariants()}>
        See the components
      </Link>
    </main>
  )
}
