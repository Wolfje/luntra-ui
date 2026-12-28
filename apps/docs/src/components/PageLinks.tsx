import { Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { buttonVariants } from 'luntra-ui'
import type { NavigationGroup } from '@/lib/navigation'

/** Links to the pages before and after this one, in the order of the navigation. */
export const PageLinks = ({ navigation, url }: { navigation: NavigationGroup[]; url: string }) => {
  const pages = navigation
    .flatMap((group) => group.pages)
    .flatMap((page) => [page, ...(page.pages ?? [])])
  const index = pages.findIndex((page) => page.url === url)
  const previous = pages[index - 1]
  const next = pages[index + 1]
  return (
    <nav aria-label="More pages" className="mt-16 flex flex-wrap justify-between gap-3">
      {previous && (
        <Link to={previous.url} className={buttonVariants({ variant: 'outline' })}>
          <ArrowLeft aria-hidden="true" />
          <span className="sr-only">Previous page: </span>
          {previous.title}
        </Link>
      )}
      {next && (
        <Link
          to={next.url}
          className={buttonVariants({ variant: 'outline', className: 'ml-auto' })}
        >
          <span className="sr-only">Next page: </span>
          {next.title}
          <ArrowRight aria-hidden="true" />
        </Link>
      )}
    </nav>
  )
}
