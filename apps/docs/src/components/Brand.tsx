import { Link } from '@tanstack/react-router'

export function Brand() {
  return (
    <Link
      to="/"
      className="inline-flex h-10 items-center gap-2.5 rounded-control px-1.5 font-semibold text-body text-ink focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
    >
      <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" className="size-6" />
      Luntra UI
    </Link>
  )
}
