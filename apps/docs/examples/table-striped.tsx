import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from 'luntra-ui'

const months = [
  { month: 'August', orders: '1,204', returns: '38', sales: '£48,160' },
  { month: 'September', orders: '1,318', returns: '41', sales: '£52,720' },
  { month: 'October', orders: '1,287', returns: '35', sales: '£51,480' },
  { month: 'November', orders: '1,942', returns: '67', sales: '£77,680' },
  { month: 'December', orders: '2,356', returns: '92', sales: '£94,240' },
]

const TableStriped = () => (
  <Table striped aria-label="Sales by month" className="w-full">
    <TableHeader>
      <TableRow>
        <TableHead>Month</TableHead>
        <TableHead numeric>Orders</TableHead>
        <TableHead numeric>Returns</TableHead>
        <TableHead numeric>Sales</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {months.map(({ month, orders, returns, sales }) => (
        <TableRow key={month}>
          <TableHead scope="row">{month}</TableHead>
          <TableCell numeric>{orders}</TableCell>
          <TableCell numeric>{returns}</TableCell>
          <TableCell numeric>{sales}</TableCell>
        </TableRow>
      ))}
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableHead scope="row">Total</TableHead>
        <TableCell numeric>8,107</TableCell>
        <TableCell numeric>273</TableCell>
        <TableCell numeric>£324,280</TableCell>
      </TableRow>
    </TableFooter>
  </Table>
)

export default TableStriped
