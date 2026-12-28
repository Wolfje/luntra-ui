import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  Field,
  FieldLabel,
  InputGroupAddon,
} from '@wolfje/luntra-ui'
import { Search } from 'lucide-react'

const zones = [
  {
    region: 'Europe',
    items: [
      { value: 'lon', label: 'London', offset: 'GMT+0' },
      { value: 'ams', label: 'Amsterdam', offset: 'GMT+1' },
      { value: 'ath', label: 'Athens', offset: 'GMT+2' },
    ],
  },
  {
    region: 'Americas',
    items: [
      { value: 'nyc', label: 'New York', offset: 'GMT−5' },
      { value: 'sao', label: 'São Paulo', offset: 'GMT−3' },
    ],
  },
  {
    region: 'Asia',
    items: [
      { value: 'sin', label: 'Singapore', offset: 'GMT+8' },
      { value: 'tok', label: 'Tokyo', offset: 'GMT+9' },
    ],
  },
]
type Region = (typeof zones)[number]
type City = Region['items'][number]

const ComboboxGroupsExample = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Time zone</FieldLabel>
    <Combobox items={zones}>
      <ComboboxInput placeholder="Search cities">
        <InputGroupAddon>
          <Search aria-hidden="true" />
        </InputGroupAddon>
      </ComboboxInput>
      <ComboboxContent>
        <ComboboxEmpty />
        <ComboboxList>
          {({ region, items }: Region) => (
            <ComboboxGroup key={region} items={items}>
              <ComboboxLabel>{region}</ComboboxLabel>
              <ComboboxCollection>
                {(city: City) => (
                  <ComboboxItem key={city.value} value={city} note={city.offset}>
                    {city.label}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  </Field>
)

export default ComboboxGroupsExample
