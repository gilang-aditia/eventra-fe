// @ts-nocheck
import type { ReactNode } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'
import { logout } from '@/features/auth/store/authSlice'
import { AppSidebar } from '@/features/layout/components/AppSidebar'
import { SiteHeader } from '@/features/layout/components/SiteHeader'
import {
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar'

const titleMap: Record<string, string> = {
  dashboard: 'Dashboard',
  'menu-1': 'Menu 1',
  users: 'Users',
  analytics: 'Analytics',
  settings: 'Settings',
  projects: 'My Projects',
  documents: 'Documents',
  support: 'Support',
}

interface Props {
  children: ReactNode
}

export function AppLayout({ children }: Props) {
  const { user } = useSelector((state: any) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  function handleLogout() {
    dispatch(logout())
    navigate('/login')
  }

  const pathSegment = location.pathname.split('/').pop() || ''
  const pageTitle = titleMap[pathSegment] || pathSegment.charAt(0).toUpperCase() + pathSegment.slice(1)

  const isAdmin = user?.role === 'admin'
  const prefix = isAdmin ? 'admin' : 'client'

  const navMain: Array<{ title: string; url: string; icon: string }> = [
    { title: 'Dashboard', url: `/${prefix}/dashboard`, icon: 'LayoutDashboardIcon' },
    { title: 'Menu 1', url: `/${prefix}/menu-1`, icon: 'FileTextIcon' },
  ]

  if (isAdmin) {
    navMain.push(
      { title: 'Users', url: '/admin/users', icon: 'UsersIcon' },
      { title: 'Analytics', url: '/admin/analytics', icon: 'ChartBarIcon' },
      { title: 'Settings', url: '/admin/settings', icon: 'Settings2Icon' },
    )
  } else {
    navMain.push(
      { title: 'My Projects', url: '/client/projects', icon: 'FolderIcon' },
      { title: 'Documents', url: '/client/documents', icon: 'FileTextIcon' },
      { title: 'Support', url: '/client/support', icon: 'CircleHelpIcon' },
    )
  }

  return (
    <SidebarProvider>
      <AppSidebar
        user={user}
        navMain={navMain}
        onLogout={handleLogout}
      />
      <SidebarInset>
        <SiteHeader title={pageTitle} />
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
