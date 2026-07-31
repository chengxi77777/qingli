import { RiShieldLine } from 'react-icons/ri'
import './Placeholder.css'

export default function Audit() {
  return (
    <div className="admin-placeholder">
      <div className="ph-icon"><RiShieldLine size={28} /></div>
      <h2>审核中心</h2>
      <p>内容审核 · 举报处理 · 违规记录</p>
    </div>
  )
}
