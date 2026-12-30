import { Badge } from 'luntra-ui'
import { DataTable, type DataTableColumn } from 'luntra-ui/data-table'

interface Project {
  id: string
  name: string
  owner: string
  status: string
  budget: number
  updated: string
}

const projects: Project[] = [
  {
    id: '1',
    name: 'Checkout redesign',
    owner: 'Ada Moss',
    status: 'Live',
    budget: 48000,
    updated: '2026-12-28',
  },
  {
    id: '2',
    name: 'Mobile onboarding',
    owner: 'Jonas Kerr',
    status: 'In review',
    budget: 32500,
    updated: '2026-12-27',
  },
  {
    id: '3',
    name: 'Billing portal',
    owner: 'Ada Moss',
    status: 'Live',
    budget: 54000,
    updated: '2026-12-23',
  },
  {
    id: '4',
    name: 'Team invites',
    owner: 'Jonas Kerr',
    status: 'Live',
    budget: 12800,
    updated: '2026-12-22',
  },
  {
    id: '5',
    name: 'Audit log',
    owner: 'Lena Voss',
    status: 'In review',
    budget: 18200,
    updated: '2026-12-21',
  },
  {
    id: '6',
    name: 'Dark mode',
    owner: 'Rosa Tan',
    status: 'Live',
    budget: 9500,
    updated: '2026-12-20',
  },
  {
    id: '7',
    name: 'Usage reports',
    owner: 'Ada Moss',
    status: 'In review',
    budget: 27400,
    updated: '2026-12-19',
  },
  {
    id: '8',
    name: 'Help centre',
    owner: 'Lena Voss',
    status: 'Draft',
    budget: 8200,
    updated: '2026-12-17',
  },
  {
    id: '9',
    name: 'Data import',
    owner: 'Jonas Kerr',
    status: 'Delayed',
    budget: 36800,
    updated: '2026-12-14',
  },
  {
    id: '10',
    name: 'Search index',
    owner: 'Lena Voss',
    status: 'Delayed',
    budget: 21000,
    updated: '2026-12-12',
  },
  {
    id: '11',
    name: 'Partner directory',
    owner: 'Rosa Tan',
    status: 'Draft',
    budget: 16500,
    updated: '2026-12-10',
  },
  {
    id: '12',
    name: 'Legacy exports',
    owner: 'Rosa Tan',
    status: 'Failed',
    budget: 6400,
    updated: '2026-12-09',
  },
]

const variants = {
  Live: 'success',
  'In review': 'info',
  Draft: 'default',
  Delayed: 'warning',
  Failed: 'destructive',
} as const

const money = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  maximumFractionDigits: 0,
})
const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })

const columns: DataTableColumn<Project>[] = [
  { id: 'name', header: 'Project', value: ({ name }) => name, sort: 'text', filter: 'text' },
  { id: 'owner', header: 'Owner', value: ({ owner }) => owner, sort: 'text', filter: 'options' },
  {
    id: 'status',
    header: 'Status',
    value: ({ status }) => status,
    cell: ({ status }) => (
      <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>
    ),
    sort: 'text',
    filter: 'options',
    options: Object.keys(variants),
  },
  {
    id: 'budget',
    header: 'Budget',
    value: ({ budget }) => budget,
    format: (value) => money.format(Number(value)),
    sort: 'number',
    filter: 'range',
    unit: '£',
    numeric: true,
  },
  {
    id: 'updated',
    header: 'Updated',
    value: ({ updated }) => updated,
    format: (value) => day.format(new Date(value)),
    sort: 'date',
    numeric: true,
  },
]

const DataTableStripedExample = () => (
  <DataTable
    aria-label="Projects"
    striped
    className="w-full"
    columns={columns}
    rows={projects}
    getRowId={({ id }) => id}
    defaultState={{ sort: { id: 'updated', desc: true }, pageSize: 5 }}
  />
)

export default DataTableStripedExample
