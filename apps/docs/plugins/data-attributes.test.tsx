import { render, screen } from '@testing-library/react'
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  Autocomplete,
  AutocompleteInput,
  Button,
  Checkbox,
  Collapsible,
  CollapsibleTrigger,
  Combobox,
  ComboboxInput,
  Dialog,
  DialogContent,
  DialogTitle,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  Field,
  FieldLabel,
  HoverCard,
  HoverCardTrigger,
  Input,
  InputGroupInput,
  Listbox,
  ListboxItem,
  ListboxList,
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  NativeSelect,
  NumberField,
  NumberFieldInput,
  OTPField,
  OTPFieldInput,
  PasswordField,
  PasswordFieldInput,
  Progress,
  RadioGroup,
  RadioGroupItem,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectTrigger,
  Sheet,
  SheetContent,
  SheetTitle,
  Switch,
  Tabs,
  TabsList,
  TabsTrigger,
  Textarea,
  ToggleGroup,
  ToggleGroupItem,
  Toolbar,
  ToolbarButton,
} from '@wolfje/luntra-ui'
import { expect, test } from 'vitest'
import { dataAttributes } from './remark-data-attributes'

/** The documented attributes of one part. */
const documented = (component: string, part: string) => {
  const attributes = dataAttributes(component).find((entry) => entry.part === part)?.attributes
  return attributes?.map(({ name }) => name) ?? []
}

/** Base UI's own bookkeeping, which it leaves out of its docs. */
const internal = /^data-(base-ui-|composite-|rootownerid|length)/

/** The data attributes that an element really has. */
const actual = (element: HTMLElement) =>
  element.getAttributeNames().filter((name) => name.startsWith('data-') && !internal.test(name))

test.each([
  [
    'Button',
    'Button',
    <Button key="x" disabled>
      x
    </Button>,
    () => screen.getByRole('button'),
    'data-disabled',
  ],
  [
    'Tabs',
    'TabsTrigger',
    <Tabs key="x" defaultValue="a">
      <TabsList>
        <TabsTrigger value="a">x</TabsTrigger>
      </TabsList>
    </Tabs>,
    () => screen.getByRole('tab'),
    'data-active',
  ],
  [
    'Input',
    'Input',
    <Field key="x" invalid>
      <Input />
    </Field>,
    () => screen.getByRole('textbox'),
    'data-invalid',
  ],
  [
    'Field',
    'FieldLabel',
    <Field key="x" invalid>
      <FieldLabel>x</FieldLabel>
    </Field>,
    () => screen.getByText('x'),
    'data-invalid',
  ],
  [
    'Dialog',
    'DialogContent',
    <Dialog key="x" open>
      <DialogContent>
        <DialogTitle>x</DialogTitle>
      </DialogContent>
    </Dialog>,
    () => screen.getByRole('dialog'),
    'data-open',
  ],
  [
    'AlertDialog',
    'AlertDialogContent',
    <AlertDialog key="x" open>
      <AlertDialogContent>
        <AlertDialogTitle>x</AlertDialogTitle>
      </AlertDialogContent>
    </AlertDialog>,
    () => screen.getByRole('alertdialog'),
    'data-open',
  ],
  [
    'Sheet',
    'SheetContent',
    <Sheet key="x" open>
      <SheetContent>
        <SheetTitle>x</SheetTitle>
      </SheetContent>
    </Sheet>,
    () => screen.getByRole('dialog'),
    'data-swipe-direction',
  ],
  [
    'HoverCard',
    'HoverCardTrigger',
    <HoverCard key="x" defaultOpen>
      <HoverCardTrigger>x</HoverCardTrigger>
    </HoverCard>,
    () => screen.getByRole('button'),
    'data-popup-open',
  ],
  [
    'Progress',
    'Progress',
    <Progress key="x" value={100} aria-label="x" />,
    () => screen.getByRole('progressbar'),
    'data-complete',
  ],
  [
    'Collapsible',
    'CollapsibleTrigger',
    <Collapsible key="x" defaultOpen>
      <CollapsibleTrigger>x</CollapsibleTrigger>
    </Collapsible>,
    () => screen.getByRole('button'),
    'data-panel-open',
  ],
  [
    'Toolbar',
    'ToolbarButton',
    <Toolbar key="x">
      <ToolbarButton disabled>x</ToolbarButton>
    </Toolbar>,
    () => screen.getByRole('button'),
    'data-disabled',
  ],
  [
    'DropdownMenu',
    'DropdownMenuContent',
    <DropdownMenu key="x" open>
      <DropdownMenuContent />
    </DropdownMenu>,
    () => screen.getByRole('menu'),
    'data-open',
  ],
  [
    'DropdownMenu',
    'DropdownMenuCheckboxItem',
    <DropdownMenu key="x" open>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem checked>x</DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>,
    () => screen.getByRole('menuitemcheckbox'),
    'data-checked',
  ],
  [
    'Menubar',
    'MenubarTrigger',
    <Menubar key="x">
      <MenubarMenu>
        <MenubarTrigger disabled>x</MenubarTrigger>
      </MenubarMenu>
    </Menubar>,
    () => screen.getByRole('menuitem'),
    'data-disabled',
  ],
  [
    'ToggleGroup',
    'ToggleGroupItem',
    <ToggleGroup key="x" value={['a']}>
      <ToggleGroupItem value="a">x</ToggleGroupItem>
    </ToggleGroup>,
    () => screen.getByRole('button'),
    'data-pressed',
  ],
  [
    'SegmentedControl',
    'SegmentedControlItem',
    <SegmentedControl key="x" value="a">
      <SegmentedControlItem value="a">x</SegmentedControlItem>
    </SegmentedControl>,
    () => screen.getByRole('radio'),
    'data-checked',
  ],
  [
    'Textarea',
    'Textarea',
    <Textarea key="x" disabled />,
    () => screen.getByRole('textbox'),
    'data-disabled',
  ],
  [
    'NativeSelect',
    'NativeSelect',
    <NativeSelect key="x" disabled />,
    () => screen.getByRole('combobox'),
    'data-disabled',
  ],
  [
    'InputGroup',
    'InputGroupInput',
    <InputGroupInput key="x" disabled />,
    () => screen.getByRole('textbox'),
    'data-disabled',
  ],
  [
    'Select',
    'SelectTrigger',
    <Select key="x">
      <SelectTrigger />
    </Select>,
    () => screen.getByRole('combobox'),
    'data-placeholder',
  ],
  [
    'Checkbox',
    'Checkbox',
    <Checkbox key="x" checked />,
    () => screen.getByRole('checkbox'),
    'data-checked',
  ],
  [
    'Switch',
    'Switch',
    <Switch key="x" checked />,
    () => screen.getByRole('switch'),
    'data-checked',
  ],
  [
    'RadioGroup',
    'RadioGroupItem',
    <RadioGroup key="x" value="a">
      <RadioGroupItem value="a" />
    </RadioGroup>,
    () => screen.getByRole('radio'),
    'data-checked',
  ],
  [
    'Listbox',
    'ListboxItem',
    <Listbox key="x" value="a">
      <ListboxList>
        <ListboxItem value="a">x</ListboxItem>
      </ListboxList>
    </Listbox>,
    () => screen.getByRole('option'),
    'data-selected',
  ],
  [
    'Combobox',
    'ComboboxInput',
    <Combobox key="x" disabled>
      <ComboboxInput />
    </Combobox>,
    () => screen.getByRole('combobox'),
    'data-disabled',
  ],
  [
    'Autocomplete',
    'AutocompleteInput',
    <Autocomplete key="x" disabled>
      <AutocompleteInput />
    </Autocomplete>,
    () => screen.getByRole('combobox'),
    'data-disabled',
  ],
  [
    'NumberField',
    'NumberFieldInput',
    <NumberField key="x" disabled>
      <NumberFieldInput />
    </NumberField>,
    () => screen.getByRole('textbox'),
    'data-disabled',
  ],
  [
    'PasswordField',
    'PasswordFieldInput',
    <PasswordField key="x" revealed>
      <PasswordFieldInput />
    </PasswordField>,
    () => screen.getByRole('textbox'),
    'data-revealed',
  ],
  [
    'OTPField',
    'OTPFieldInput',
    <OTPField key="x" length={1} disabled>
      <OTPFieldInput />
    </OTPField>,
    () => screen.getByRole('textbox'),
    'data-disabled',
  ],
])('%s: the docs have the attributes of %s', (component, part, element, find, expected) => {
  render(element)
  expect(actual(find())).toContain(expected)
  expect(documented(component, part)).toEqual(expect.arrayContaining(actual(find())))
})

test('a part that is made of another on small screens has the attributes of both', () => {
  expect(documented('NavigationMenu', 'NavigationMenuTrigger')).toEqual(
    expect.arrayContaining(['data-popup-open', 'data-panel-open']),
  )
})
