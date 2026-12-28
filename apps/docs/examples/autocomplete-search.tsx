import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  InputGroupAddon,
  InputGroupButton,
} from '@wolfje/luntra-ui'
import { Search } from 'lucide-react'
import { useState } from 'react'

const searches = [
  'checkout redesign',
  'checkout errors in December',
  'check who has access',
  'spell check settings',
  'export report',
]

const AutocompleteSearchExample = () => {
  const [found, setFound] = useState('')

  return (
    <form
      className="grid w-full max-w-sm gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setFound(String(new FormData(event.currentTarget).get('search')))
      }}
    >
      <Autocomplete name="search" submitOnItemClick items={searches} defaultValue="check">
        <AutocompleteInput aria-label="Search projects and files">
          <InputGroupAddon align="inline-end">
            <InputGroupButton type="submit" aria-label="Search">
              <Search aria-hidden="true" />
            </InputGroupButton>
          </InputGroupAddon>
        </AutocompleteInput>
        <AutocompleteContent>
          <AutocompleteList>
            {(search: string) => (
              <AutocompleteItem key={search} value={search}>
                {search}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <p role="status" className="text-caption text-ink-muted">
        {found && `You searched for “${found}”.`}
      </p>
    </form>
  )
}

export default AutocompleteSearchExample
