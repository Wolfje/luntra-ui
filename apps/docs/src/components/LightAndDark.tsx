import {
  Badge,
  type BadgeProps,
  Button,
  Card,
  CardContent,
  Progress,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@wolfje/luntra-ui'
import {
  ChartColumn,
  ChevronLeft,
  ChevronRight,
  Folder,
  House,
  Inbox,
  Orbit,
  Plus,
  Settings,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { lightTheme } from '@/lib/tokens'

const projects: {
  name: string
  status: string
  variant: BadgeProps['variant']
  updated: string
}[] = [
  { name: 'Checkout redesign', status: 'Live', variant: 'success', updated: '2 h ago' },
  { name: 'Mobile onboarding', status: 'In review', variant: 'info', updated: 'Yesterday' },
  { name: 'Search index', status: 'Delayed', variant: 'warning', updated: '12 Dec' },
  { name: 'Legacy exports', status: 'Failed', variant: 'destructive', updated: '9 Dec' },
]

/** An app to look at, not to use. */
const App = () => (
  <SidebarProvider className="h-full min-h-0">
    <Sidebar collapsible="none" className="h-full">
      <SidebarHeader>
        <p className="flex h-12 items-center gap-2 px-1 font-semibold text-ink text-ui">
          <Orbit className="size-8 p-1 text-primary-ink" />
          Acme workspace
        </p>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<House />}>Home</SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<Inbox />} badge={4}>
                Inbox
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<Folder />} isActive>
                Projects
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<ChartColumn />}>Reports</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Team</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<Users />}>People</SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<Settings />}>Settings</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
    <SidebarInset>
      <div className="grid grid-cols-1 content-start gap-5 p-8 max-md:p-5">
        <div className="flex items-center gap-3">
          <p className="mr-auto text-title">Projects</p>
          <Button variant="outline" className="max-md:hidden">
            Export
          </Button>
          <Button>
            <Plus />
            New
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead numeric>Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map(({ name, status, variant, updated }) => (
              <TableRow key={name} selected={name === 'Mobile onboarding'}>
                <TableHead scope="row">{name}</TableHead>
                <TableCell>
                  <Badge variant={variant}>{status}</Badge>
                </TableCell>
                <TableCell numeric className="text-ink-muted">
                  {updated}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="grid grid-cols-2 gap-5 max-md:hidden">
          <Card>
            <CardContent className="flex items-center justify-between text-ui">
              Weekly email
              <Switch aria-label="Weekly email" defaultChecked />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="grid gap-3 text-ui">
              <span className="flex justify-between">
                Storage <span>64%</span>
              </span>
              <Progress aria-label="Storage" value={64} />
            </CardContent>
          </Card>
        </div>
      </div>
    </SidebarInset>
  </SidebarProvider>
)

/** The same app in light and in dark, with an edge between them that people can move. */
export const LightAndDark = () => {
  const [edge, setEdge] = useState(50)
  return (
    <div className="relative h-122 overflow-hidden border-line border-y max-md:h-100">
      <div
        inert
        aria-hidden="true"
        className="absolute inset-0 bg-canvas text-ink"
        style={lightTheme}
      >
        <App />
      </div>
      <div
        inert
        aria-hidden="true"
        className="dark absolute inset-0 bg-canvas text-ink"
        style={{ clipPath: `inset(0 0 0 ${edge}%)` }}
      >
        <App />
      </div>
      {/* It covers the whole picture, so that people can drag from anywhere. */}
      <input
        type="range"
        min={0}
        max={100}
        step={0.1}
        value={edge}
        onChange={(event) => setEdge(event.target.valueAsNumber)}
        onKeyDown={(event) => {
          const step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[event.key]
          if (!step) return
          event.preventDefault()
          setEdge(Math.min(100, Math.max(0, edge + step)))
        }}
        aria-label="How much of the app is light"
        aria-valuetext={`${Math.round(edge)}% light`}
        className="peer absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-luntra-500 peer-focus-visible:[&>span]:outline-2"
        style={{ left: `${edge}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex size-12 -translate-1/2 items-center justify-center rounded-full bg-moon-0 text-luntra-600 shadow-overlay outline-luntra-500 outline-offset-2">
          <ChevronLeft className="size-5" />
          <ChevronRight className="-ml-1 size-5" />
        </span>
      </span>
    </div>
  )
}
