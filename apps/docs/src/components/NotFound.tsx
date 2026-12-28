import { Link as RouterLink } from '@tanstack/react-router'
import { Link } from '@wolfje/luntra-ui'

export const NotFound = () => (
  <main id="content" tabIndex={-1} className="grid gap-3 p-8 outline-none">
    <h1 className="text-title">Page not found</h1>
    <p>
      <Link render={<RouterLink to="/" />}>Go to the home page</Link>
    </p>
  </main>
)
