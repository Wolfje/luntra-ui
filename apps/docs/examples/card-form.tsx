import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldLabel,
  Input,
} from '@wolfje/luntra-ui'

const CardForm = () => (
  <Card className="w-full max-w-sm">
    <CardHeader>
      <CardTitle level={4}>Invite someone</CardTitle>
      <CardDescription>They get an email with a link.</CardDescription>
    </CardHeader>
    <CardContent>
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" placeholder="name@example.com" />
      </Field>
    </CardContent>
    <CardFooter className="justify-end">
      <Button>Send invite</Button>
    </CardFooter>
  </Card>
)

export default CardForm
