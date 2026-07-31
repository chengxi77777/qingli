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
      <div className="profile">
        <div className="not-logged">
          <div className="avatar-placeholder">
            <RiUser3Line size={36} />
          </div>
          <h2>个人中心</h2>
          <p>登录后查看更多</p>
          <button className="login-btn" onClick={() => navigate('/login')}>登录 / 注册</button>
        </div>
      </div>
    )
  }

  return (
    <div className="profile">
      <div className="user-header">
        <img className="avatar" src={userInfo?.avatarUrl || 'https://via.placeholder.com/64'} alt="头像" />
        <div>
          <h3 className="nickname">{nickname || '青鲤用户'}</h3>
          <p className="bio">{userInfo?.bio || '这个人很懒，什么都没写'}</p>
        </div>
      </div>

      <div className="info-section">
        <div className="info-item"><span>学号</span><span>{userInfo?.studentId || ''}</span></div>
        <div className="info-item"><span>专业</span><span>{userInfo?.majorName || '未设置'}</span></div>
        <div className="info-item"><span>班级</span><span>{userInfo?.className || '未设置'}</span></div>
        <div className="info-item"><span>年级</span><span>{userInfo?.grade ? `${userInfo.grade}级` : '未设置'}</span></div>
      </div>

      <button className="logout-btn" onClick={logout}>退出登录</button>
    </div>
  )
}
