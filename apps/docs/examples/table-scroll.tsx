import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@wolfje/luntra-ui'

const quarters = ['Jan to Mar', 'Apr to Jun', 'Jul to Sep', 'Oct to Dec']
const teams = [
  { name: 'Design', hours: [120, 140, 95, 130] },
  { name: 'Engineering', hours: [310, 295, 340, 325] },
  { name: 'Support', hours: [88, 102, 97, 110] },
]

const TableScroll = () => (
  <Table mobile="scroll" className="w-full">
    <TableCaption>Hours of each team in 2026</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>Team</TableHead>
        {quarters.map((quarter) => (
          <TableHead key={quarter} numeric>
            {quarter}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
    <TableBody>
      {teams.map(({ name, hours }) => (
        <TableRow key={name}>
          <TableHead scope="row">{name}</TableHead>
          {quarters.map((quarter, index) => (
            <TableCell key={quarter} numeric>
              {hours[index]}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableHead scope="row">Total</TableHead>
        {quarters.map((quarter, index) => (
          <TableCell key={quarter} numeric>
            {teams.reduce((sum, { hours }) => sum + (hours[index] ?? 0), 0)}
          </TableCell>
        ))}
      </TableRow>
    </TableFooter>
  </Table>
)

export default TableScroll
