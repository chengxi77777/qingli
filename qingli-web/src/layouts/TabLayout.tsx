import { NavLink, Outlet } from 'react-router-dom'
import { RiHome5Line, RiHome5Fill, RiRecycleLine, RiRecycleFill, RiChat3Line, RiChat3Fill, RiUser3Line, RiUser3Fill } from 'react-icons/ri'
import './TabLayout.css'

const tabs = [
  { path: '/', label: '首页', Icon: RiHome5Line, ActiveIcon: RiHome5Fill },
  { path: '/secondhand', label: '传承', Icon: RiRecycleLine, ActiveIcon: RiRecycleFill },
  { path: '/message', label: '消息', Icon: RiChat3Line, ActiveIcon: RiChat3Fill },
  { path: '/profile', label: '我的', Icon: RiUser3Line, ActiveIcon: RiUser3Fill },
]

export default function TabLayout() {
  return (
    <div className="tab-layout">
      <main className="tab-content">
        <Outlet />
      </main>
      <nav className="tab-bar" role="navigation" aria-label="主导航">
        {tabs.map((t) => (
          <NavLink
            key={t.path}
            to={t.path}
            end={t.path === '/'}
            className={({ isActive }) => `tab-item ${isActive ? 'active' : ''}`}
          >
            {({ isActive }) => (
              <>
                <span className="tab-icon">
                  {isActive ? <t.ActiveIcon size={22} /> : <t.Icon size={22} />}
                </span>
                <span className="tab-label">{t.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
