import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  RiDashboardLine, RiUserLine, RiFileListLine,
  RiSettings3Line, RiBarChartLine, RiShieldLine, RiLogoutBoxRLine,
  RiGraduationCapLine,
} from 'react-icons/ri'
import './AdminLayout.css'

const menuItems = [
  { path: '/', label: '仪表盘', Icon: RiDashboardLine },
  { path: '/users', label: '用户管理', Icon: RiUserLine },
  { path: '/content', label: '内容管理', Icon: RiFileListLine },
  { path: '/stats', label: '数据统计', Icon: RiBarChartLine },
  { path: '/audit', label: '审核中心', Icon: RiShieldLine },
  { path: '/academic', label: '专业班级', Icon: RiGraduationCapLine },
  { path: '/settings', label: '系统设置', Icon: RiSettings3Line },
]

export default function AdminLayout() {
  const navigate = useNavigate()
  const nickname = localStorage.getItem('admin_nickname') || '管理员'

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_nickname')
    navigate('/login', { replace: true })
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="sidebar-logo">青鲤管理</div>
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <item.Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <span className="topbar-title">管理后台</span>
          <div className="topbar-right">
            <span className="topbar-user">{nickname}</span>
            <button className="logout-btn" onClick={handleLogout} title="退出登录">
              <RiLogoutBoxRLine size={16} />
            </button>
          </div>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
