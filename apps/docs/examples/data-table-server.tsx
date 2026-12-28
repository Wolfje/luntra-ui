import { DataTable, type DataTableColumn, type DataTableState } from '@wolfje/luntra-ui/data-table'
import { useEffect, useState } from 'react'

interface Person {
  id: number
  name: string
  team: string
}

/** Stands in for your server. It has 2,000 people, and sends one page of them. */
const loadPeople = async (
  { search, sort, filters, page, pageSize }: DataTableState,
  signal: AbortSignal,
) => {
  await new Promise((resolve) => setTimeout(resolve, 600))
  signal.throwIfAborted()
  const teams = ['Design', 'Engineering', 'Support']
  const everyone = Array.from({ length: 2000 }, (_, index) => ({
    id: index + 1,
    name: `Person ${index + 1}`,
    team: teams[index % 3] ?? '',
  }))
  const team = Array.isArray(filters.team) ? filters.team : teams
  const matches = everyone.filter(
    (person) =>
      person.name.toLowerCase().includes(search.trim().toLowerCase()) && team.includes(person.team),
  )
  if (sort?.desc) matches.reverse()
  return { rows: matches.slice((page - 1) * pageSize, page * pageSize), total: matches.length }
}

const columns: DataTableColumn<Person>[] = [
  { id: 'name', header: 'Name', value: ({ name }) => name, sort: 'text' },
  {
    id: 'team',
    header: 'Team',
    value: ({ team }) => team,
    filter: 'options',
    options: ['Design', 'Engineering', 'Support'],
  },
]

const firstState: DataTableState = { search: '', sort: null, filters: {}, page: 1, pageSize: 5 }

const DataTableServerExample = () => {
  const [state, setState] = useState(firstState)
  const [people, setPeople] = useState<{ rows: Person[]; total: number }>({ rows: [], total: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // A newer request stops the one before it, so an old answer never wins.
    const controller = new AbortController()
    setLoading(true)
    loadPeople(state, controller.signal)
      .then((answer) => {
        setPeople(answer)
        setLoading(false)
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) throw error
      })
    return () => controller.abort()
  }, [state])

  return (
    <DataTable
      aria-label="People"
      className="w-full"
      columns={columns}
      rows={people.rows}
      rowCount={people.total}
      getRowId={({ id }) => String(id)}
      state={state}
      onStateChange={setState}
      loading={loading}
    />
  )
}

export default DataTableServerExample
