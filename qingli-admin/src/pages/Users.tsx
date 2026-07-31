import { RiUserLine } from 'react-icons/ri'
import './Placeholder.css'

export default function Users() {
  return (
    <div className="admin-placeholder">
      <div className="ph-icon"><RiUserLine size={28} /></div>
      <h2>用户管理</h2>
      <p>用户列表 · 封禁管理 · 角色分配</p>
    </div>
  )
}
