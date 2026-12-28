import {
  Badge,
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenuItem,
  Field,
  FieldError,
  FieldLabel,
  FieldOptional,
  Form,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  NativeSelect,
  NativeSelectOption,
  Toaster,
  toast,
} from '@wolfje/luntra-ui'
import { DataTable, type DataTableColumn } from '@wolfje/luntra-ui/data-table'
import { today } from '@wolfje/luntra-ui/date-picker'
import { Archive, Plus } from 'lucide-react'
import { useState } from 'react'

type Status = 'Live' | 'In review' | 'Draft' | 'Delayed' | 'Failed'

interface Project {
  id: string
  name: string
  owner: string
  status: Status
  budget: number
  updated: string
}

const firstProjects: Project[] = [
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
  {
    id: '13',
    name: 'Single sign-on',
    owner: 'Rosa Tan',
    status: 'In review',
    budget: 41000,
    updated: '2026-12-16',
  },
  {
    id: '14',
    name: 'Email templates',
    owner: 'Ada Moss',
    status: 'Live',
    budget: 7300,
    updated: '2026-12-15',
  },
  {
    id: '15',
    name: 'Status page',
    owner: 'Lena Voss',
    status: 'Live',
    budget: 5900,
    updated: '2026-12-11',
  },
  {
    id: '16',
    name: 'Role permissions',
    owner: 'Jonas Kerr',
    status: 'Live',
    budget: 29900,
    updated: '2026-12-07',
  },
  {
    id: '17',
    name: 'Tax settings',
    owner: 'Ada Moss',
    status: 'Delayed',
    budget: 19800,
    updated: '2026-12-02',
  },
  {
    id: '18',
    name: 'File previews',
    owner: 'Lena Voss',
    status: 'Live',
    budget: 15100,
    updated: '2026-11-27',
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
    cell: ({ status }) => <Badge variant={variants[status]}>{status}</Badge>,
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

const people = ['Ada Moss', 'Jonas Kerr', 'Lena Voss', 'Rosa Tan']

const ScreenProjectsExample = () => {
  const [projects, setProjects] = useState(firstProjects)
  const [isOpen, setIsOpen] = useState(false)

  const archive = (ids: string[]) => {
    setProjects((current) => current.filter(({ id }) => !ids.includes(id)))
    toast({
      title: ids.length === 1 ? 'Project archived' : `${ids.length} projects archived`,
      action: { label: 'Undo', onClick: () => setProjects(projects) },
    })
  }

  const add = ({ name, owner, budget }: Record<string, unknown>) => {
    const project: Project = {
      id: crypto.randomUUID(),
      name: String(name),
      owner: String(owner),
      budget: Number(budget) || 0,
      status: 'Draft',
      updated: today(),
    }
    setProjects([project, ...projects])
    setIsOpen(false)
    toast({ title: `${project.name} added`, variant: 'success' })
  }

  return (
    <div className="grid grid-cols-1 gap-5">
      <h1 className="text-title">Projects</h1>
      <DataTable
        aria-label="Projects"
        columns={columns}
        rows={projects}
        getRowId={({ id }) => id}
        defaultState={{ sort: { id: 'updated', desc: true } }}
        labels={{ search: 'Search projects', noMatches: 'No projects match these filters' }}
        selectable
        selectionActions={(ids) => (
          <Button variant="ghost" size="sm" onClick={() => archive(ids)}>
            <Archive aria-hidden="true" />
            Archive
          </Button>
        )}
        rowActions={({ id }) => (
          <DropdownMenuItem onClick={() => archive([id])}>
            <Archive aria-hidden="true" />
            Archive
          </DropdownMenuItem>
        )}
        toolbar={
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger render={<Button className="max-md:w-full" />}>
              <Plus aria-hidden="true" />
              New project
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New project</DialogTitle>
              </DialogHeader>
              <Form className="mt-5 gap-5" onFormSubmit={add}>
                <Field name="name">
                  <FieldLabel>Name</FieldLabel>
                  <Input required autoComplete="off" />
                  <FieldError match="valueMissing">Give the project a name.</FieldError>
                </Field>
                <Field name="owner">
                  <FieldLabel>Owner</FieldLabel>
                  <NativeSelect>
                    {people.map((person) => (
                      <NativeSelectOption key={person}>{person}</NativeSelectOption>
                    ))}
                  </NativeSelect>
                </Field>
                <Field name="budget">
                  <FieldLabel>
                    Budget <FieldOptional>Optional</FieldOptional>
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupAddon>£</InputGroupAddon>
                    <InputGroupInput type="number" min={0} />
                  </InputGroup>
                </Field>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline">Cancel</Button>} />
                  <Button type="submit">Add project</Button>
                </DialogFooter>
              </Form>
            </DialogContent>
          </Dialog>
        }
      />
      <Toaster />
    </div>
  )
}

export default ScreenProjectsExample
