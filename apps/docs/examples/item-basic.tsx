import {
  Avatar,
  Button,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '@wolfje/luntra-ui'

const ItemBasicExample = () => (
  <Item variant="outline" className="max-w-md">
    <ItemMedia>
      <Avatar name="Ada Moss" aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Ada Moss</ItemTitle>
      <ItemDescription>ada@example.com</ItemDescription>
    </ItemContent>
    <ItemActions>
      <Button variant="outline" size="sm">
        Invite
      </Button>
    </ItemActions>
  </Item>
)

export default ItemBasicExample
