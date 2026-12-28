import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@wolfje/luntra-ui'

const CollapsibleDisabled = () => (
  <Collapsible
    disabled
    className="w-full max-w-sm rounded-card border border-line bg-surface px-4 py-1"
  >
    <CollapsibleTrigger>Billing, for admins only</CollapsibleTrigger>
    <CollapsibleContent>Invoices go to the owner.</CollapsibleContent>
  </Collapsible>
)

export default CollapsibleDisabled
