import { Link, useLocation } from '@tanstack/react-router'
import {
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
  SidebarTrigger,
} from '@wolfje/luntra-ui'
import type { ReactNode } from 'react'
import type { NavigationGroup } from '@/lib/navigation'
import { Brand } from './Brand'
import { Search } from './Search'
import { SkipLink } from './SkipLink'
import { ThemeSwitch } from './ThemeSwitch'

/** The header and navigation around every docs page. */
export function DocsLayout({
  navigation,
  children,
}: {
  navigation: NavigationGroup[]
  children: ReactNode
}) {
  const path = useLocation({ select: (location) => location.pathname.replace(/\/$/, '') })
  return (
    <SidebarProvider>
      <SkipLink />
      <Sidebar collapsible="none" aria-label="Docs">
        <SidebarHeader>
          <Brand />
        </SidebarHeader>
        <SidebarContent>
          {navigation.map((group) => (
            <SidebarGroup key={group.title}>
              <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
              <SidebarMenu>
                {group.pages.map((page) => (
                  <SidebarMenuItem key={page.url}>
                    <SidebarMenuButton
                      isActive={page.url === path}
                      render={<Link to={page.url} activeProps={{ 'aria-current': undefined }} />}
                    >
                      {page.title}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-1 border-line border-b bg-canvas px-3">
          <div className="flex items-center gap-1 md:hidden">
            <SidebarTrigger />
            <Brand />
          </div>
          <div className="ml-auto flex items-center gap-1">
            <Search />
            <ThemeSwitch />
          </div>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
