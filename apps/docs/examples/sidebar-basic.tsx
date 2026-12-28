import {
  Avatar,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from '@wolfje/luntra-ui'
import {
  ChartColumn,
  ChevronsUpDown,
  Folder,
  House,
  Inbox,
  Orbit,
  Settings,
  Users,
} from 'lucide-react'

const SidebarBasic = () => (
  <SidebarProvider className="h-140 min-h-0 overflow-hidden rounded-card border border-line">
    <Sidebar aria-label="Example" className="h-full">
      <SidebarHeader>
        <SidebarMenuButton size="lg" icon={<Orbit className="size-8 p-1 text-primary-ink" />}>
          Acme workspace
        </SidebarMenuButton>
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
            <SidebarMenuSub icon={<Folder />} label="Projects" defaultOpen isActive>
              <SidebarMenuSubItem>
                <SidebarMenuSubButton isActive>All projects</SidebarMenuSubButton>
              </SidebarMenuSubItem>
              <SidebarMenuSubItem>
                <SidebarMenuSubButton>Drafts</SidebarMenuSubButton>
              </SidebarMenuSubItem>
            </SidebarMenuSub>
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
      <SidebarFooter>
        <Item size="sm" className="px-1 hover:bg-sidebar-hover" render={<button type="button" />}>
          <ItemMedia>
            <Avatar name="Ada Moss" size="sm" aria-hidden="true" />
          </ItemMedia>
          <ItemContent className="group-data-collapsed/sidebar:sr-only">
            <ItemTitle>Ada Moss</ItemTitle>
            <ItemDescription>ada@example.com</ItemDescription>
          </ItemContent>
          <ItemActions className="group-data-collapsed/sidebar:hidden">
            <ChevronsUpDown aria-hidden="true" />
          </ItemActions>
        </Item>
      </SidebarFooter>
    </Sidebar>
    <SidebarInset>
      <div className="flex h-14 items-center gap-2 border-line border-b px-3">
        <SidebarTrigger />
        <span className="font-semibold text-ui">All projects</span>
      </div>
    </SidebarInset>
  </SidebarProvider>
)

export default SidebarBasic
