import { getRouteApi, Link } from '@tanstack/react-router'
import { Item, ItemContent, ItemTitle } from '@wolfje/luntra-ui'

const docsRoute = getRouteApi('/_docs')

/** The components of one group on the All components page, with what each is for. */
export const ComponentList = ({ group: title }: { group: string }) => {
  const { components } = docsRoute.useLoaderData()
  const group = components.find((item) => item.title === title)
  if (!group) throw new Error(`There is no group ${title}`)
  return (
    <ul className="mt-4 grid grid-cols-2 gap-3 max-md:grid-cols-1">
      {group.components.map(({ title: name, url, description }) => (
        <li key={url} className="flex">
          <Item variant="outline" className="items-start p-4" render={<Link to={url} />}>
            <ItemContent>
              <ItemTitle>{name}</ItemTitle>
              <span className="mt-0.5 block font-normal text-ink-muted text-ui">{description}</span>
            </ItemContent>
          </Item>
        </li>
      ))}
    </ul>
  )
}
