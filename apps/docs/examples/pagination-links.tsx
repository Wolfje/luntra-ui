import { Pagination } from '@wolfje/luntra-ui'

const PaginationLinks = () => (
  <Pagination
    aria-label="Search results"
    page={5}
    total={12}
    // biome-ignore lint/a11y/useAnchorContent: the page number becomes its content
    renderLink={(page) => <a href={`#page-${page}`} />}
    className="max-md:w-full"
  />
)

export default PaginationLinks
