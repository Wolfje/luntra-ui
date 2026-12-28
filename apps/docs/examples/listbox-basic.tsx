import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@wolfje/luntra-ui'

const ListboxBasicExample = () => (
  <Listbox defaultValue="published">
    <div className="w-full max-w-60">
      <ListboxLabel>Folder</ListboxLabel>
      <ListboxList>
        <ListboxGroup>
          <ListboxGroupLabel>Mine</ListboxGroupLabel>
          <ListboxItem value="drafts">Drafts</ListboxItem>
          <ListboxItem value="published">Published</ListboxItem>
          <ListboxItem value="archive">Archive</ListboxItem>
        </ListboxGroup>
        <ListboxGroup>
          <ListboxGroupLabel>Shared</ListboxGroupLabel>
          <ListboxItem value="design">Design team</ListboxItem>
          <ListboxItem value="marketing" disabled>
            Marketing
          </ListboxItem>
        </ListboxGroup>
      </ListboxList>
    </div>
  </Listbox>
)

export default ListboxBasicExample
