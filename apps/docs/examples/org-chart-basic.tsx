import { OrgChart, OrgChartCheck } from '@wolfje/luntra-ui'
import { useState } from 'react'

interface Part {
  name: string
  needs?: number
  parts?: Part[]
}

const complex: Part = {
  name: 'Central complex',
  parts: [
    {
      name: 'Primary services',
      parts: [
        {
          name: 'Module 1',
          parts: [{ name: 'Engineering unit' }, { name: 'Fire unit', needs: 2 }],
        },
        { name: 'Module 2', parts: [{ name: 'Police unit' }, { name: 'Medical unit' }] },
      ],
    },
    {
      name: 'Secondary services',
      parts: [
        { name: 'Module 3', parts: [{ name: 'Transport unit' }, { name: 'Water unit' }] },
        { name: 'Module 4', parts: [{ name: 'Repair unit' }, { name: 'Trade unit' }] },
      ],
    },
  ],
}

const OrgChartBasicExample = () => {
  const [completed, setCompleted] = useState(['Module 4'])

  return (
    <OrgChart
      aria-label="Parts of the central complex"
      className="w-full"
      data={complex}
      getChildren={({ parts }) => parts}
      getId={({ name }) => name}
      getName={({ name }) => name}
      completed={completed}
      onCompletedChange={setCompleted}
      showProgress
      renderNode={({ name, needs = 1 }) => (
        <div className="flex items-start gap-2">
          <OrgChartCheck />
          <div className="flex-1">
            <p>{name}</p>
            <p className="font-normal text-caption text-ink-muted">needs {needs}</p>
          </div>
        </div>
      )}
    />
  )
}

export default OrgChartBasicExample
