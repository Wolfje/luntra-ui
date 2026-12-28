import { ScrollArea } from '@wolfje/luntra-ui'

const activity = [
  ['Ada Moss', 'published version 12'],
  ['Jonas Kerr', 'renamed “Homepage”'],
  ['Lena Voss', 'left a comment'],
  ['Rosa Tan', 'joined the project'],
  ['Ada Moss', 'added 14 files'],
  ['Jonas Kerr', 'closed a task'],
  ['Lena Voss', 'changed the due date'],
  ['Rosa Tan', 'uploaded a photo'],
]

const ScrollAreaBasic = () => (
  <ScrollArea fade aria-label="Activity" className="h-56 w-full rounded-card border border-line">
    <ul className="p-2">
      {activity.map(([person, action]) => (
        <li key={action} className="flex h-12 items-center px-2 font-normal text-ui">
          <span className="truncate">
            <strong className="font-semibold">{person}</strong> {action}
          </span>
        </li>
      ))}
    </ul>
  </ScrollArea>
)

export default ScrollAreaBasic
