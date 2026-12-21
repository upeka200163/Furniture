import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function ProtectedRoute({admin=false}) {
  const {user, loading} = useAuth()
  if (loading) return <main className="section empty-state">Checking your account…</main>
  if (!user) return <Navigate to="/signin" replace />
  if (admin && user.role !== 'admin') return <Navigate to="/" replace />
  return <Outlet />
}
