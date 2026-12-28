import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@wolfje/luntra-ui'

const roles = [
  { value: 'viewer', label: 'Viewer', can: 'Can read and comment' },
  { value: 'editor', label: 'Editor', can: 'Can change and publish' },
  { value: 'admin', label: 'Admin', can: 'Can manage people and billing' },
  { value: 'owner', label: 'Owner', can: 'Only one per workspace', disabled: true },
]

const SelectBasicExample = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Role</FieldLabel>
    <Select items={roles} defaultValue="editor">
      <SelectTrigger>
        <SelectValue placeholder="Choose one" />
      </SelectTrigger>
      <SelectContent>
        {roles.map(({ value, label, can, disabled }) => (
          <SelectItem key={value} value={value} disabled={disabled} description={can}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </Field>
)

export default SelectBasicExample
