import { Avatar, OrgChart } from '@wolfje/luntra-ui'
import { UserPlus } from 'lucide-react'

interface Person {
  name: string
  role: string
  isOpenRole?: boolean
  team?: Person[]
}

const director: Person = {
  name: 'Nina Patel',
  role: 'Managing director',
  team: [
    {
      name: 'Ada Moss',
      role: 'Design',
      team: [
        { name: 'Iris Bloom', role: 'Research' },
        { name: 'Theo Lund', role: 'Brand' },
      ],
    },
    {
      name: 'Jonas Kerr',
      role: 'Engineering',
      team: [
        { name: 'Lena Voss', role: 'Web' },
        { name: 'Milo Grant', role: 'Mobile' },
        { name: 'Open role', role: 'Data', isOpenRole: true },
      ],
    },
    { name: 'Rosa Tan', role: 'Marketing' },
  ],
}

const OrgChartPeopleExample = () => (
  <OrgChart
    aria-label="Team"
    className="w-full"
    data={director}
    getChildren={({ team }) => team}
    getId={({ name, role }) => `${name}, ${role}`}
    getName={({ name }) => name}
    defaultDepth={2}
    nodeClassName={({ isOpenRole }) => (isOpenRole ? 'border-dashed' : undefined)}
    renderNode={({ name, role, isOpenRole }) => (
      <div className="flex flex-col items-center gap-2 text-center max-md:flex-row max-md:gap-3 max-md:text-left">
        {isOpenRole ? (
          <UserPlus aria-hidden="true" className="m-2.5 size-5 text-ink-muted" />
        ) : (
          <Avatar name={name} aria-hidden="true" />
        )}
        <div>
          <p>{name}</p>
          <p className="font-normal text-caption text-ink-muted">{role}</p>
        </div>
      </div>
    )}
  />
)

export default OrgChartPeopleExample
