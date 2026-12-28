import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <main id="content" tabIndex={-1} className="grid gap-3 p-8 outline-none">
      <h1 className="text-title">Page not found</h1>
      <p>
        <Link to="/" className="text-primary-ink underline">
          Go to the home page
        </Link>
      </p>
    </main>
  )
}
