import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '@wolfje/luntra-ui'
import { ChevronRight, FileText } from 'lucide-react'

const ItemLinkExample = () => (
  <Item variant="muted" className="max-w-md" render={<a href="#release-notes" />}>
    <ItemMedia variant="icon">
      <FileText aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Release notes</ItemTitle>
      <ItemDescription>Edited by Jonas, 2 h ago</ItemDescription>
    </ItemContent>
    <ItemActions>
      <ChevronRight aria-hidden="true" />
    </ItemActions>
  </Item>
)

export default ItemLinkExample
