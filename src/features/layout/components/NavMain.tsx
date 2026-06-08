// @ts-nocheck
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { CirclePlusIcon, MailIcon, LayoutDashboardIcon, UsersIcon, ChartBarIcon, Settings2Icon, FolderIcon, FileTextIcon, CircleHelpIcon } from "lucide-react"

const iconMap = {
  LayoutDashboardIcon: <LayoutDashboardIcon />,
  UsersIcon: <UsersIcon />,
  ChartBarIcon: <ChartBarIcon />,
  Settings2Icon: <Settings2Icon />,
  FolderIcon: <FolderIcon />,
  FileTextIcon: <FileTextIcon />,
  CircleHelpIcon: <CircleHelpIcon />,
}

export function NavMain({ items }) {
  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center gap-2">
            <SidebarMenuButton
              tooltip="Quick Create"
              className="min-w-8 bg-primary text-primary-foreground duration-200 ease-linear hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground"
            >
              <CirclePlusIcon />
              <span>Quick Create</span>
            </SidebarMenuButton>
            <Button
              size="icon"
              className="size-8 group-data-[collapsible=icon]:opacity-0"
              variant="outline"
            >
              <MailIcon />
              <span className="sr-only">Inbox</span>
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton tooltip={item.title} render={<Link to={item.url} />}>
                {iconMap[item.icon] || item.icon}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
