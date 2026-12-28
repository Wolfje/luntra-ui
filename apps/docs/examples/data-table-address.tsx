import { DataTable, type DataTableColumn, type DataTableState } from '@wolfje/luntra-ui/data-table'
import { useEffect, useState } from 'react'

interface Project {
  id: string
  name: string
  status: string
}

const projects: Project[] = [
  { id: '1', name: 'Checkout redesign', status: 'Live' },
  { id: '2', name: 'Mobile onboarding', status: 'In review' },
  { id: '3', name: 'Billing portal', status: 'Live' },
  { id: '4', name: 'Team invites', status: 'Live' },
  { id: '5', name: 'Audit log', status: 'In review' },
  { id: '6', name: 'Dark mode', status: 'Live' },
  { id: '7', name: 'Usage reports', status: 'In review' },
  { id: '8', name: 'Help centre', status: 'Draft' },
  { id: '9', name: 'Data import', status: 'Delayed' },
  { id: '10', name: 'Search index', status: 'Delayed' },
]

const columns: DataTableColumn<Project>[] = [
  { id: 'name', header: 'Project', value: ({ name }) => name, sort: 'text' },
  {
    id: 'status',
    header: 'Status',
    value: ({ status }) => status,
    filter: 'options',
    options: ['Live', 'In review', 'Draft', 'Delayed'],
  },
]

/** Turns `?search=log&status=Live&status=Draft&sort=-name&page=2` into a state. */
const readAddress = (address: string): Partial<DataTableState> => {
  const params = new URLSearchParams(address)
  const sort = params.get('sort')
  return {
    search: params.get('search') ?? '',
    sort: sort ? { id: sort.replace('-', ''), desc: sort.startsWith('-') } : null,
    filters: { status: params.getAll('status') },
    page: Number(params.get('page') ?? 1),
  }
}

/** Only what differs from the start, so that the address stays short. */
const writeAddress = ({ search, sort, filters, page }: DataTableState) => {
  const params = new URLSearchParams()
  if (search) params.set('search', search)
  if (sort) params.set('sort', sort.desc ? `-${sort.id}` : sort.id)
  if (Array.isArray(filters.status)) {
    for (const status of filters.status) params.append('status', status)
  }
  if (page > 1) params.set('page', String(page))
  return params.toString()
}

const DataTableAddressExample = () => {
  const [state, setState] = useState<Partial<DataTableState>>({ pageSize: 5 })

  // The server doesn't know the address here. A router can give it to you at once.
  useEffect(() => setState({ pageSize: 5, ...readAddress(window.location.search) }), [])

  return (
    <DataTable
      aria-label="Projects in the address"
      className="w-full"
      columns={columns}
      rows={projects}
      getRowId={({ id }) => id}
      state={state}
      onStateChange={(next) => {
        setState(next)
        window.history.replaceState(null, '', `${window.location.pathname}?${writeAddress(next)}`)
      }}
    />
  )
}

export default DataTableAddressExample
