import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@wolfje/luntra-ui'

const zones = [
  { region: 'Europe', cities: ['Amsterdam', 'Athens', 'Lisbon', 'London'] },
  { region: 'Americas', cities: ['Mexico City', 'New York', 'São Paulo'] },
  { region: 'Asia', cities: ['Mumbai', 'Singapore', 'Tokyo'] },
]

const SelectGroupsExample = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Time zone</FieldLabel>
    <Select>
      <SelectTrigger>
        <SelectValue placeholder="Choose one" />
      </SelectTrigger>
      <SelectContent>
        {zones.map(({ region, cities }) => (
          <SelectGroup key={region}>
            <SelectLabel>{region}</SelectLabel>
            {cities.map((city) => (
              <SelectItem key={city} value={city}>
                {city}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  </Field>
)

export default SelectGroupsExample
