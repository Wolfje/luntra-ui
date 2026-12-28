import {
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
import { ChartColumn, CircleUser, Folder, House, Inbox, Orbit, Settings, Users } from 'lucide-react'

export default function SidebarBasic() {
  return (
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
          <SidebarMenuButton size="lg" icon={<CircleUser className="size-8 p-1" />}>
            Ada Moss
          </SidebarMenuButton>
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
}
