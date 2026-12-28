import {
  Field,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '@wolfje/luntra-ui'
import { Search, X } from 'lucide-react'
import { useState } from 'react'

const InputGroupBasicExample = () => {
  const [search, setSearch] = useState('release')

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Search</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <Search aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput value={search} onValueChange={setSearch} />
        {search && (
          <InputGroupAddon align="inline-end">
            <InputGroupText>12 results</InputGroupText>
            <InputGroupButton aria-label="Clear search" onClick={() => setSearch('')}>
              <X aria-hidden="true" />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
    </Field>
  )
}

export default InputGroupBasicExample
