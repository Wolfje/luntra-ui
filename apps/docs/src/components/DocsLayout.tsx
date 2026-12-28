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
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from 'luntra-ui'
import type { ReactNode } from 'react'
import type { NavigationGroup, NavigationPage } from '@/lib/navigation'
import { Brand } from './Brand'
import { Search } from './Search'
import { SkipLink } from './SkipLink'
import { ThemeSwitch } from './ThemeSwitch'

/** Marks the page itself, and more lightly the page above the current one. */
const currentIn = (page: NavigationPage, path: string) => {
  if (page.url === path) return 'page'
  return page.pages?.some((below) => below.url === path) ? true : undefined
}

/** The header and navigation around every docs page. */
export const DocsLayout = ({
  navigation,
  children,
}: {
  navigation: NavigationGroup[]
  children: ReactNode
}) => {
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
                      aria-current={currentIn(page, path)}
                      render={<Link to={page.url} activeOptions={{ exact: true }} />}
                    >
                      {page.title}
                    </SidebarMenuButton>
                    {page.pages && (
                      <SidebarMenu className="my-1 ml-5 border-sidebar-line border-l pl-3">
                        {page.pages.map((below) => (
                          <SidebarMenuSubItem key={below.url}>
                            <SidebarMenuSubButton
                              isActive={below.url === path}
                              render={<Link to={below.url} activeOptions={{ exact: true }} />}
                            >
                              {below.title}
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenu>
                    )}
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
