import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  Field,
  FieldDescription,
  FieldLabel,
} from '@wolfje/luntra-ui'

const titles = ['Designer', 'Design lead', 'Developer', 'Product manager', 'Researcher', 'Writer']

const AutocompleteBasicExample = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Job title</FieldLabel>
    <Autocomplete items={titles}>
      <AutocompleteInput placeholder="Designer" />
      <AutocompleteContent>
        <AutocompleteList>
          {(title: string) => (
            <AutocompleteItem key={title} value={title}>
              {title}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
    <FieldDescription>Any title is fine. The list only saves typing.</FieldDescription>
  </Field>
)

export default AutocompleteBasicExample
