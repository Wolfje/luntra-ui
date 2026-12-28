import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxCreate,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  Field,
  FieldDescription,
  FieldLabel,
} from '@wolfje/luntra-ui'
import { useState } from 'react'

const ComboboxMultipleExample = () => {
  const [labels, setLabels] = useState(['Design', 'Mobile', 'Research', 'Accessibility', 'Billing'])
  const [value, setValue] = useState(['Design', 'Mobile'])

  const addLabel = (label: string) => {
    setLabels([...labels, label])
    setValue([...value, label])
  }

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Labels</FieldLabel>
      <Combobox multiple items={labels} value={value} onValueChange={setValue} onCreate={addLabel}>
        <ComboboxChips>
          <ComboboxValue>
            {(chosen: string[]) =>
              chosen.map((label) => <ComboboxChip key={label}>{label}</ComboboxChip>)
            }
          </ComboboxValue>
          <ComboboxChipsInput placeholder="Add a label" />
        </ComboboxChips>
        <ComboboxContent>
          <ComboboxEmpty />
          <ComboboxList>
            {(label: string) => (
              <ComboboxItem key={label} value={label}>
                {label}
              </ComboboxItem>
            )}
          </ComboboxList>
          <ComboboxCreate />
        </ComboboxContent>
      </Combobox>
      <FieldDescription>Pick several, or type a new one.</FieldDescription>
    </Field>
  )
}

export default ComboboxMultipleExample
