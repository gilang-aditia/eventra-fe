// @ts-nocheck
import type { ReactNode } from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const rolePermissions: Record<string, string[]> = {
  admin: ['admin', 'client'],
  client: ['client'],
}

interface Props {
  children: ReactNode
  allowedRoles: string[]
}

export function ProtectedRoute({ children, allowedRoles }: Props) {
  const { isAuthenticated, user } = useSelector((state: any) => state.auth)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.some((r: string) => rolePermissions[user?.role]?.includes(r))) {
    return <Navigate to={`/${user?.role}/dashboard`} replace />
  }

  return children
}
