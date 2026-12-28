import { render, screen } from '@testing-library/react'
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Field,
  FieldLabel,
  Input,
  Tabs,
  TabsList,
  TabsTrigger,
} from '@wolfje/luntra-ui'
import { expect, test } from 'vitest'
import { dataAttributes } from './remark-data-attributes'

/** The documented attributes of one part. */
const documented = (component: string, part: string) => {
  const attributes = dataAttributes(component).find((entry) => entry.part === part)?.attributes
  return attributes?.map(({ name }) => name) ?? []
}

/** Base UI's own bookkeeping, which it leaves out of its docs. */
const internal = /^data-(base-ui-|composite-)/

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
])('%s: the docs have the attributes of %s', (component, part, element, find, expected) => {
  render(element)
  expect(actual(find())).toContain(expected)
  expect(documented(component, part)).toEqual(expect.arrayContaining(actual(find())))
})
