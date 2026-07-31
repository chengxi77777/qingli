import { useNavigate } from 'react-router-dom'
import { useUserStore } from '@/store/useUserStore'
import { useEffect } from 'react'
import { RiToolsLine, RiSeedlingLine, RiCameraLine } from 'react-icons/ri'
import './Home.css'

const modules = [
  { path: '/campus-tools', title: '校园轻工具', desc: '食堂排队 · 空教室 · 快递点', Icon: RiToolsLine },
  { path: '/emotion', title: '情绪树洞', desc: '匿名倾诉 · 看见同类就是安慰', Icon: RiSeedlingLine },
  { path: '', title: '此刻动态', desc: '校园随手拍 · 失物招领 · 紧急互助', Icon: RiCameraLine },
]

export default function Home() {
  const { isLoggedIn, nickname, loadFromStorage, fetchUserInfo } = useUserStore()
  const navigate = useNavigate()

  useEffect(() => { loadFromStorage() }, [loadFromStorage])
  useEffect(() => { if (isLoggedIn) fetchUserInfo() }, [isLoggedIn, fetchUserInfo])

  return (
    <div className="home">
      <header className="home-header">
        <h1 className="home-title">青鲤</h1>
        <p className="home-subtitle">每条青鲤，都在寻找跃入龙门的同伴</p>
      </header>

      <div className="module-list">
        {modules.map((m) => (
          <div
            key={m.title}
            className="module-card"
            onClick={() => m.path && navigate(m.path)}
            style={{ cursor: m.path ? 'pointer' : 'default' }}
          >
            <div className="module-icon-wrap">
              <m.Icon size={22} />
            </div>
            <div className="module-text">
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {isLoggedIn ? (
        <p className="welcome">欢迎回来，{nickname || '青鲤用户'}</p>
      ) : (
        <button className="login-btn" onClick={() => navigate('/profile')}>
          登录体验更多
        </button>
      )}
    </div>
  )
}
