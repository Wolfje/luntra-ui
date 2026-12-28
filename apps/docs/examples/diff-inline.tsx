import { Diff } from 'luntra-ui/diff'

const before = `Refund policy

You can return an item within 14 days.
The item has to be unused.
We pay you back within 10 working days.

Questions? Call us on weekdays.`

const after = `Refund policy

You can return an item within 30 days.
The item has to be unused and in its box.
Returns are free.
We pay you back within 10 working days.

Questions? Call us on weekdays.`

const DiffInlineExample = () => (
  <Diff title="refund-policy.txt" before={before} after={after} defaultView="inline" />
)

export default DiffInlineExample
