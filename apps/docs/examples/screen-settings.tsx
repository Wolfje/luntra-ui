import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldOptional,
  Form,
  Input,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Switch,
  Textarea,
  Toaster,
  toast,
} from '@wolfje/luntra-ui'
import { DatePicker } from '@wolfje/luntra-ui/date-picker'
import { useState } from 'react'

const languages = [
  { value: 'en', label: 'English' },
  { value: 'nl', label: 'Nederlands' },
  { value: 'de', label: 'Deutsch' },
]

const alerts = [
  { name: 'comments', label: 'Comments', text: 'When someone answers you.' },
  { name: 'reviews', label: 'Reviews', text: 'When someone asks you for a review.' },
  { name: 'news', label: 'News', text: 'What is new, once a month.' },
]

const ScreenSettingsExample = () => {
  const [isSaving, setIsSaving] = useState(false)

  const save = async () => {
    setIsSaving(true)
    // Stands in for your server.
    await new Promise((resolve) => setTimeout(resolve, 600))
    setIsSaving(false)
    toast({ title: 'Settings saved', variant: 'success' })
  }

  return (
    <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-5">
      <h1 className="text-title">Settings</h1>
      <Form className="gap-5" onFormSubmit={save}>
        <Card>
          <CardHeader>
            <CardTitle level={2}>Profile</CardTitle>
            <CardDescription>What others in the workspace see.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field name="name">
                <FieldLabel>Name</FieldLabel>
                <Input required autoComplete="name" defaultValue="Ada Moss" />
                <FieldError match="valueMissing">Enter your name.</FieldError>
              </Field>
              <Field name="email">
                <FieldLabel>Email</FieldLabel>
                <Input type="email" required autoComplete="email" defaultValue="ada@example.com" />
                <FieldDescription>We send your alerts here.</FieldDescription>
                <FieldError match="valueMissing">Enter your email.</FieldError>
                <FieldError match="typeMismatch">Use the form name@example.com.</FieldError>
              </Field>
              <Field name="about">
                <FieldLabel>
                  About you <FieldOptional>Optional</FieldOptional>
                </FieldLabel>
                <Textarea autoGrow />
              </Field>
              <Field name="language">
                <FieldLabel>Language</FieldLabel>
                <Select items={languages} defaultValue="en">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map(({ value, label }) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field name="away">
                <FieldLabel>
                  Away <FieldOptional>Optional</FieldOptional>
                </FieldLabel>
                <DatePicker mode="range" showClear placeholder="Choose the days you are off" />
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle level={2}>Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              {alerts.map(({ name, label, text }) => (
                <Field key={name} name={name} orientation="horizontal">
                  <FieldContent>
                    <FieldLabel>{label}</FieldLabel>
                    <FieldDescription>{text}</FieldDescription>
                  </FieldContent>
                  <Switch defaultChecked={name !== 'news'} />
                </Field>
              ))}
            </FieldGroup>
          </CardContent>
        </Card>
        <div className="flex justify-end">
          <Button type="submit" loading={isSaving} className="max-md:w-full">
            Save settings
          </Button>
        </div>
      </Form>
      <Separator />
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Leave the workspace</ItemTitle>
          <ItemDescription>Your projects go to the owner of the workspace.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="outline">Leave</Button>} />
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Leave the Acme workspace?</AlertDialogTitle>
                <AlertDialogDescription>
                  You lose access to 6 projects. Someone has to invite you to come back.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Stay</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={() => toast({ title: 'This is only an example, so you are still here' })}
                >
                  Leave workspace
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </ItemActions>
      </Item>
      <Toaster />
    </div>
  )
}

export default ScreenSettingsExample
