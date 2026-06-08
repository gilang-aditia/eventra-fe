// @ts-nocheck
import type { ReactNode } from "react"

import { NavDocuments } from "@/features/layout/components/NavDocuments"
import { NavMain } from "@/features/layout/components/NavMain"
import { NavSecondary } from "@/features/layout/components/NavSecondary"
import { NavUser } from "@/features/layout/components/NavUser"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  DatabaseIcon,
  FileChartColumnIcon,
  FileIcon,
  Settings2Icon,
  CircleHelpIcon,
  SearchIcon,
  CommandIcon,
} from "lucide-react"

interface NavItem {
  title: string
  url: string
  icon: ReactNode
}

interface SidebarUser {
  name: string
  email: string
  avatar: string
  role?: string
}

interface Props {
  user: SidebarUser | null
  navMain: Array<{ title: string; url: string; icon: string }>
  onLogout: () => void
  [key: string]: any
}

const navSecondary: NavItem[] = [
  { title: "Settings", url: "#", icon: <Settings2Icon /> },
  { title: "Get Help", url: "#", icon: <CircleHelpIcon /> },
  { title: "Search", url: "#", icon: <SearchIcon /> },
]

const documents = [
  { name: "Data Library", url: "#", icon: <DatabaseIcon /> },
  { name: "Reports", url: "#", icon: <FileChartColumnIcon /> },
  { name: "Word Assistant", url: "#", icon: <FileIcon /> },
]

export function AppSidebar({ user, navMain, onLogout, ...props }: Props) {
  const data = {
    user: user || { name: "User", email: "user@example.com", avatar: "" },
    navMain: navMain || [],
  }

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<a href="#" />}
            >
              <CommandIcon className="size-5!" />
              <span className="text-base font-semibold">Project1</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments items={documents} />
        <NavSecondary items={navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} onLogout={onLogout} />
      </SidebarFooter>
    </Sidebar>
  );
}
