import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  SegmentedControl,
  SegmentedControlItem,
} from '@wolfje/luntra-ui'
import { DataTable, type DataTableColumn } from '@wolfje/luntra-ui/data-table'
import { useState } from 'react'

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
]

const columns: DataTableColumn<Project>[] = [
  { id: 'name', header: 'Project', value: ({ name }) => name, sort: 'text' },
  { id: 'status', header: 'Status', value: ({ status }) => status, filter: 'options' },
]

const DataTableStatesExample = () => {
  const [state, setState] = useState('loading')

  return (
    <div className="grid w-full gap-6">
      <SegmentedControl aria-label="State" value={state} onValueChange={setState}>
        <SegmentedControlItem value="loading">Loading</SegmentedControlItem>
        <SegmentedControlItem value="again">Loading again</SegmentedControlItem>
        <SegmentedControlItem value="empty">Empty</SegmentedControlItem>
      </SegmentedControl>
      <DataTable
        aria-label="Projects"
        columns={columns}
        rows={state === 'again' ? projects : []}
        loading={state !== 'empty'}
        defaultState={{ pageSize: 4 }}
        pageSizes={[4, 8]}
        getRowId={({ id }) => id}
        empty={
          <Empty>
            <EmptyHeader>
              <EmptyTitle>No projects yet</EmptyTitle>
              <EmptyDescription>Start one, and it shows up here.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button>New project</Button>
            </EmptyContent>
          </Empty>
        }
      />
    </div>
  )
}

export default DataTableStatesExample
