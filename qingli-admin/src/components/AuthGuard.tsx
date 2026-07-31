import { Navigate, useLocation } from 'react-router-dom'

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('admin_token')
  const pwdChanged = localStorage.getItem('admin_pwd_changed')
  const location = useLocation()

  if (!token) return <Navigate to="/login" replace />

  // 未修改初始密码，强制跳转到修改密码页
  if (pwdChanged !== '1' && location.pathname !== '/change-password') {
    return <Navigate to="/change-password" replace />
  }

  return <>{children}</>
}
