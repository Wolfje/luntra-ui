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
import { ArrowLeft, ChartColumn, Folder, Orbit, Settings } from 'lucide-react'
import type { ReactNode } from 'react'
import { SkipLink } from './SkipLink'
import { ThemeSwitch } from './ThemeSwitch'

const screens = [
  { path: '/examples/dashboard', title: 'Dashboard', icon: <ChartColumn /> },
  { path: '/examples/projects', title: 'Projects', icon: <Folder /> },
  { path: '/examples/settings', title: 'Settings', icon: <Settings /> },
] as const

/** An app around the example screens, so that they show as they would in one. */
export const ScreenLayout = ({ children }: { children: ReactNode }) => {
  const path = useLocation({ select: (location) => location.pathname.replace(/\/$/, '') })
  return (
    <SidebarProvider>
      <SkipLink />
      <Sidebar aria-label="Example app">
        <SidebarHeader>
          <p className="flex h-12 items-center gap-2 px-1 font-semibold text-ink text-ui">
            <Orbit aria-hidden="true" className="size-8 shrink-0 p-1 text-primary-ink" />
            <span className="truncate group-data-collapsed/sidebar:sr-only">Acme workspace</span>
          </p>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              {screens.map(({ path: to, title, icon }) => (
                <SidebarMenuItem key={to}>
                  <SidebarMenuButton icon={icon} isActive={to === path} render={<Link to={to} />}>
                    {title}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>This is an example</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  icon={<ArrowLeft />}
                  // The frame on the docs page shows this too, and the docs don't fit in it.
                  render={<Link to="/docs/$" params={{ _splat: 'examples' }} target="_top" />}
                >
                  Back to the docs
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-line border-b bg-canvas px-3">
          <SidebarTrigger />
          <ThemeSwitch />
        </header>
        <main
          id="content"
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl p-6 outline-none max-md:p-4"
        >
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
