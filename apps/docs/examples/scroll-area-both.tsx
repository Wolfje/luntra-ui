import { ScrollArea } from '@wolfje/luntra-ui'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const projects = [
  'Checkout redesign',
  'Mobile onboarding',
  'Search index',
  'Legacy exports',
  'Billing page',
  'Help centre',
]

const ScrollAreaBoth = () => (
  <ScrollArea
    orientation="both"
    aria-label="Hours per month"
    className="h-44 w-full rounded-card border border-line"
  >
    <table className="font-normal text-ui tabular-nums">
      <thead className="text-ink-muted">
        <tr>
          <th className="h-11 px-4 text-left font-medium">Project</th>
          {months.map((month) => (
            <th key={month} className="px-4 text-right font-medium">
              {month}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {projects.map((project, row) => (
          <tr key={project} className="border-line border-t">
            <th scope="row" className="h-11 whitespace-nowrap px-4 text-left font-medium">
              {project}
            </th>
            {months.map((month, column) => (
              <td key={month} className="px-4 text-right">
                {((row * 5 + column * 7) % 11) + 4}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </ScrollArea>
)

export default ScrollAreaBoth
