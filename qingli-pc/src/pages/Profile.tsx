import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserStore } from '@/store/useUserStore'
import { RiUser3Line } from 'react-icons/ri'
import './Profile.css'

export default function Profile() {
  const navigate = useNavigate()
  const { isLoggedIn, nickname, userInfo, logout, loadFromStorage, fetchUserInfo } = useUserStore()

  useEffect(() => { loadFromStorage() }, [loadFromStorage])
  useEffect(() => { if (isLoggedIn) fetchUserInfo() }, [isLoggedIn, fetchUserInfo])

  if (!isLoggedIn) {
    return (
      <div className="profile-page">
        <div className="profile-card not-logged">
          <div className="avatar-placeholder"><RiUser3Line size={32} /></div>
          <h2>个人中心</h2>
          <p>登录后查看更多</p>
          <button className="btn-primary" onClick={() => navigate('/login')}>登录 / 注册</button>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="user-header">
          <img className="avatar" src={userInfo?.avatarUrl || 'https://via.placeholder.com/72'} alt="头像" />
          <div>
            <h3>{nickname || '青鲤用户'}</h3>
            <p className="bio">{userInfo?.bio || '这个人很懒，什么都没写'}</p>
          </div>
        </div>
      </div>

      <div className="profile-card info-card">
        <h4>基本信息</h4>
        <div className="info-row"><span>学号</span><span>{userInfo?.studentId || ''}</span></div>
        <div className="info-row"><span>专业</span><span>{userInfo?.majorName || '未设置'}</span></div>
        <div className="info-row"><span>班级</span><span>{userInfo?.className || '未设置'}</span></div>
        <div className="info-row"><span>年级</span><span>{userInfo?.grade ? `${userInfo.grade}级` : '未设置'}</span></div>
        <div className="info-row"><span>手机</span><span>{userInfo?.phone || '未绑定'}</span></div>
      </div>

      <button className="btn-logout" onClick={logout}>退出登录</button>
    </div>
  )
}
