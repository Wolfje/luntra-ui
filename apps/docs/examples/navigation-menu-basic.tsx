import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@wolfje/luntra-ui'
import {
  BookOpen,
  ChartLine,
  Code,
  LayoutGrid,
  Newspaper,
  Orbit,
  ShieldCheck,
  Users,
  Workflow,
} from 'lucide-react'

const groups = [
  {
    name: 'Product',
    pages: [
      { name: 'Projects', icon: LayoutGrid, description: 'Plan work and see who does what' },
      { name: 'Reports', icon: ChartLine, description: 'See what is on time and what is late' },
      { name: 'Automations', icon: Workflow, description: 'Let routine steps run by themselves' },
      { name: 'Security', icon: ShieldCheck, description: 'How we keep your data safe' },
    ],
  },
  {
    name: 'Resources',
    pages: [
      { name: 'Guides', icon: BookOpen, description: 'Learn it step by step' },
      { name: 'API', icon: Code, description: 'Connect your own tools' },
      { name: 'What is new', icon: Newspaper, description: 'Changes in each release' },
      { name: 'Community', icon: Users, description: 'Ask and answer questions' },
    ],
  },
]

const NavigationMenuBasic = () => (
  <header className="flex h-16 w-full items-center gap-2 rounded-card border border-line bg-surface px-4">
    <Orbit aria-hidden className="size-8 p-1 text-primary-ink" />
    <span className="flex-1 font-semibold md:sr-only">Acme</span>
    <NavigationMenu aria-label="Example">
      <NavigationMenuList>
        {groups.map(({ name, pages }) => (
          <NavigationMenuItem key={name}>
            <NavigationMenuTrigger>{name}</NavigationMenuTrigger>
            <NavigationMenuContent>
              {pages.map(({ name, icon: Icon, description }) => (
                <NavigationMenuLink
                  key={name}
                  href="#examples"
                  icon={<Icon aria-hidden />}
                  description={description}
                >
                  {name}
                </NavigationMenuLink>
              ))}
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem>
          <NavigationMenuLink href="#examples" active>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  </header>
)

export default NavigationMenuBasic
