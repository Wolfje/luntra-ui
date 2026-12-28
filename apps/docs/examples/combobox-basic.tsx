import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Field,
  FieldLabel,
} from '@wolfje/luntra-ui'

const people = ['Ada Moss', 'Jonas Kerr', 'Lena Voss', 'Rosa Tan']

const ComboboxBasicExample = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Owner</FieldLabel>
    <Combobox items={people} defaultValue="Ada Moss">
      <ComboboxInput placeholder="Find a person" />
      <ComboboxContent>
        <ComboboxEmpty />
        <ComboboxList>
          {(person: string) => (
            <ComboboxItem key={person} value={person}>
              {person}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  </Field>
)

export default ComboboxBasicExample
