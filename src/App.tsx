// @ts-nocheck
import { useSelector } from 'react-redux'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute'
import { AppLayout } from '@/features/layout/components/AppLayout'
import LoginPage from '@/features/auth/pages/LoginPage'
import AdminDashboard from '@/features/admin/pages/Dashboard'
import ClientDashboard from '@/features/client/pages/Dashboard'
import Menu1 from '@/features/user-management/pages/Menu1'

function App() {
  const { isAuthenticated, user } = useSelector((state) => state.auth)

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to={`/${user.role}/dashboard`} replace /> : <LoginPage />
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AppLayout>
              <AdminDashboard />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/client/dashboard"
        element={
          <ProtectedRoute allowedRoles={['client']}>
            <AppLayout>
              <ClientDashboard />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/menu-1"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AppLayout>
              <Menu1 />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/menu-1"
        element={
          <ProtectedRoute allowedRoles={['client']}>
            <AppLayout>
              <Menu1 />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="*"
        element={
          isAuthenticated ? (
            <Navigate to={`/${user.role}/dashboard`} replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  )
}

export default App
