import { RiUserLine, RiFileListLine, RiChat3Line, RiAlertLine } from 'react-icons/ri'
import './Dashboard.css'

const stats = [
  { label: '总用户数', value: '0', Icon: RiUserLine },
  { label: '内容总数', value: '0', Icon: RiFileListLine },
  { label: '今日消息', value: '0', Icon: RiChat3Line },
  { label: '待审核', value: '0', Icon: RiAlertLine },
]

export default function Dashboard() {
  return (
    <div>
      <h2 className="page-title">仪表盘</h2>
      <div className="stat-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon"><s.Icon size={22} /></div>
            <div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
