import {
  Badge,
  Button,
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@wolfje/luntra-ui'

const CardBasic = () => (
  <Card className="w-full max-w-md">
    <CardHeader>
      <CardTitle level={2}>Checkout redesign</CardTitle>
      <CardAction>
        <Badge variant="success">Live</Badge>
      </CardAction>
      <CardDescription>
        Shorter form, saved cards and a clearer summary on small screens.
      </CardDescription>
    </CardHeader>
    <CardFooter>
      <span className="text-caption text-ink-muted">Changed yesterday</span>
      <Button variant="outline" size="sm">
        Open project
      </Button>
    </CardFooter>
  </Card>
)

export default CardBasic
