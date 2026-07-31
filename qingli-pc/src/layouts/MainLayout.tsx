import { NavLink, Outlet } from 'react-router-dom'
import { RiHome5Line, RiRecycleLine, RiChat3Line, RiUser3Line, RiToolsLine, RiSeedlingLine } from 'react-icons/ri'
import { useUserStore } from '@/store/useUserStore'
import { useEffect } from 'react'
import './MainLayout.css'

const navItems = [
  { path: '/', label: '首页', Icon: RiHome5Line },
  { path: '/campus-tools', label: '校园工具', Icon: RiToolsLine },
  { path: '/emotion', label: '情绪树洞', Icon: RiSeedlingLine },
  { path: '/secondhand', label: '二手传承', Icon: RiRecycleLine },
  { path: '/message', label: '消息', Icon: RiChat3Line },
]

export default function MainLayout() {
  const { isLoggedIn, nickname, loadFromStorage } = useUserStore()

  useEffect(() => { loadFromStorage() }, [loadFromStorage])

  return (
    <div className="main-layout">
      <header className="top-bar">
        <div className="top-bar-left">
          <span className="logo">青鲤</span>
        </div>
        <div className="top-bar-right">
          <NavLink to="/profile" className="user-entry">
            <RiUser3Line size={18} />
            <span>{isLoggedIn ? nickname || '青鲤用户' : '登录'}</span>
          </NavLink>
        </div>
      </header>

      <div className="layout-body">
        <aside className="sidebar">
          <nav>
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
              >
                <item.Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
