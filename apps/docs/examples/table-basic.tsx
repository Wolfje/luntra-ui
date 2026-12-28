import {
  Badge,
  type BadgeProps,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@wolfje/luntra-ui'

interface Project {
  name: string
  status: string
  variant: BadgeProps['variant']
  updated: string
}

const projects: Project[] = [
  { name: 'Checkout redesign', status: 'Live', variant: 'success', updated: '2 h ago' },
  { name: 'Mobile onboarding', status: 'In review', variant: 'info', updated: 'Yesterday' },
  { name: 'Search index', status: 'Delayed', variant: 'warning', updated: '12 Dec' },
  { name: 'Legacy exports', status: 'Failed', variant: 'destructive', updated: '9 Dec' },
]

const TableBasic = () => (
  <Table aria-label="Projects" className="w-full">
    <TableHeader>
      <TableRow>
        <TableHead>Project</TableHead>
        <TableHead>Status</TableHead>
        <TableHead numeric>Updated</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {projects.map(({ name, status, variant, updated }) => (
        <TableRow key={name} selected={name === 'Mobile onboarding'}>
          <TableHead scope="row">{name}</TableHead>
          <TableCell>
            <Badge variant={variant}>{status}</Badge>
          </TableCell>
          <TableCell numeric className="text-ink-muted">
            {updated}
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
)

export default TableBasic
