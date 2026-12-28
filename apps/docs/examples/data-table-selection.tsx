import {
  Button,
  DropdownMenuItem,
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyTitle,
  Toaster,
  toast,
} from '@wolfje/luntra-ui'
import { DataTable, type DataTableColumn } from '@wolfje/luntra-ui/data-table'
import { Archive, FolderOpen } from 'lucide-react'
import { useState } from 'react'

interface Project {
  id: string
  name: string
  status: string
}

const firstProjects: Project[] = [
  { id: '1', name: 'Checkout redesign', status: 'Live' },
  { id: '2', name: 'Mobile onboarding', status: 'In review' },
  { id: '3', name: 'Billing portal', status: 'Live' },
  { id: '4', name: 'Team invites', status: 'Live' },
  { id: '5', name: 'Audit log', status: 'In review' },
]

const columns: DataTableColumn<Project>[] = [
  { id: 'name', header: 'Project', value: ({ name }) => name, sort: 'text' },
  { id: 'status', header: 'Status', value: ({ status }) => status, filter: 'options' },
]

const DataTableSelectionExample = () => {
  const [projects, setProjects] = useState(firstProjects)
  const archive = (ids: string[]) => {
    setProjects((current) => current.filter(({ id }) => !ids.includes(id)))
    toast({
      title: ids.length === 1 ? 'Project archived' : `${ids.length} projects archived`,
      action: { label: 'Undo', onClick: () => setProjects(projects) },
    })
  }

  return (
    <>
      <DataTable
        aria-label="Projects to archive"
        className="w-full"
        columns={columns}
        rows={projects}
        getRowId={({ id }) => id}
        selectable
        defaultSelected={['1', '3']}
        selectionActions={(ids) => (
          <Button variant="ghost" size="sm" onClick={() => archive(ids)}>
            <Archive aria-hidden="true" />
            Archive
          </Button>
        )}
        rowActions={({ id, name }) => (
          <>
            <DropdownMenuItem onClick={() => toast({ title: `Opened ${name}` })}>
              <FolderOpen aria-hidden="true" />
              Open
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => archive([id])}>
              <Archive aria-hidden="true" />
              Archive
            </DropdownMenuItem>
          </>
        )}
        empty={
          <Empty>
            <EmptyHeader>
              <EmptyTitle>No projects left</EmptyTitle>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline" onClick={() => setProjects(firstProjects)}>
                Bring them back
              </Button>
            </EmptyContent>
          </Empty>
        }
      />
      <Toaster />
    </>
  )
}

export default DataTableSelectionExample
