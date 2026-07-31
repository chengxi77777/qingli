import { useNavigate } from 'react-router-dom'
import { useUserStore } from '@/store/useUserStore'
import { useEffect } from 'react'
import { RiToolsLine, RiSeedlingLine, RiCameraLine, RiRecycleLine } from 'react-icons/ri'
import './Home.css'

const modules = [
  { path: '/campus-tools', title: '校园轻工具', desc: '食堂排队 · 空教室 · 快递点', Icon: RiToolsLine },
  { path: '/emotion', title: '情绪树洞', desc: '匿名倾诉 · 看见同类就是安慰', Icon: RiSeedlingLine },
  { path: '/secondhand', title: '二手传承', desc: '跨校二手交易 · 这本书的故事', Icon: RiRecycleLine },
  { path: '', title: '此刻动态', desc: '校园随手拍 · 失物招领 · 紧急互助', Icon: RiCameraLine },
]

export default function Home() {
  const { isLoggedIn, nickname, fetchUserInfo } = useUserStore()
  const navigate = useNavigate()

  useEffect(() => { if (isLoggedIn) fetchUserInfo() }, [isLoggedIn, fetchUserInfo])

  return (
    <div className="home">
      <div className="home-banner">
        <h1>欢迎来到青鲤</h1>
        <p>每条青鲤，都在寻找跃入龙门的同伴</p>
        {isLoggedIn && <span className="welcome-tag">你好，{nickname || '青鲤用户'}</span>}
        1</div>

      <h2 className="section-title">功能模块</h2>
      <div className="module-grid">
        {modules.map((m) => (
          <div
            key={m.title}
            className="module-card"
            onClick={() => m.path && navigate(m.path)}
            style={{ cursor: m.path ? 'pointer' : 'default' }}
          >
            <div className="module-icon-wrap">
              <m.Icon size={24} />
            </div>
            <h3>{m.title}</h3>
            <p>{m.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
