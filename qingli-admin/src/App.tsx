import { HashRouter, Routes, Route } from 'react-router-dom'
import AdminLayout from '@/layouts/AdminLayout'
import AuthGuard from '@/components/AuthGuard'
import Login from '@/pages/Login'
import ChangePassword from '@/pages/ChangePassword'
import Dashboard from '@/pages/Dashboard'
import Users from '@/pages/Users'
import Content from '@/pages/Content'
import Stats from '@/pages/Stats'
import Audit from '@/pages/Audit'
import Settings from '@/pages/Settings'
import Academic from '@/pages/Academic'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/change-password" element={
          <AuthGuard><ChangePassword /></AuthGuard>
        } />
        <Route element={<AuthGuard><AdminLayout /></AuthGuard>}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/content" element={<Content />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/audit" element={<Audit />} />
          <Route path="/academic" element={<Academic />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
