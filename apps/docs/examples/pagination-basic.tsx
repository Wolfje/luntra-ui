import { Pagination } from 'luntra-ui'
import { useState } from 'react'

const PaginationBasic = () => {
  const [page, setPage] = useState(2)
  return <Pagination page={page} total={9} onPageChange={setPage} className="max-md:w-full" />
}

export default PaginationBasic
