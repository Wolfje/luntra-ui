import {
  Avatar,
  Badge,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from '@wolfje/luntra-ui'

const members = [
  { name: 'Jonas Kerr', email: 'jonas@example.com', role: 'Admin' },
  { name: 'Rosa Tan', email: 'rosa@example.com', role: 'Editor' },
  { name: 'Lena Voss', email: 'lena@example.com', role: 'Viewer' },
]

const ItemGroupExample = () => (
  <ItemGroup render={<ul />} aria-label="Members" className="w-full max-w-md">
    {members.map(({ name, email, role }) => (
      <Item key={email} size="sm" render={<li />}>
        <ItemMedia>
          <Avatar name={name} size="sm" aria-hidden="true" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{name}</ItemTitle>
          <ItemDescription>{email}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Badge>{role}</Badge>
        </ItemActions>
      </Item>
    ))}
  </ItemGroup>
)

export default ItemGroupExample
