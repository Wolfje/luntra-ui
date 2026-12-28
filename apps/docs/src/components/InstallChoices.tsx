import { Link } from '@tanstack/react-router'
import {
  buttonVariants,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from 'luntra-ui'

const choices = [
  {
    title: 'Registry',
    description: 'The shadcn command copies the code into your project.',
    reasons: [
      'You want to change how components look or work.',
      'You already use shadcn.',
      'You need only a few components.',
    ],
    page: 'installation/registry',
    link: 'Install from the registry',
  },
  {
    title: 'Package',
    description: 'npm keeps the code, and you import what you need.',
    reasons: [
      'You want to use the components as they are.',
      'You want fixes by updating, without merging code.',
      'Several apps should stay the same.',
    ],
    page: 'installation/package',
    link: 'Install the package',
  },
]

/** The two ways to install, with when to choose each. */
export const InstallChoices = () => (
  <div className="mt-6 grid grid-cols-2 gap-4 max-lg:grid-cols-1">
    {choices.map(({ title, description, reasons, page, link }) => (
      <Card key={title} className="flex flex-col">
        <CardHeader>
          <CardTitle level={2}>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <p className="font-semibold text-ui">Choose this when</p>
          <ul className="mt-2 grid list-disc gap-1.5 pl-5 text-body">
            {reasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <Link
            to="/docs/$"
            params={{ _splat: page }}
            className={buttonVariants({ variant: 'outline' })}
          >
            {link}
          </Link>
        </CardFooter>
      </Card>
    ))}
  </div>
)
