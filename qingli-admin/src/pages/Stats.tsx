import { RiBarChartLine } from 'react-icons/ri'
import './Placeholder.css'

export default function Stats() {
  return (
    <div className="admin-placeholder">
      <div className="ph-icon"><RiBarChartLine size={28} /></div>
      <h2>数据统计</h2>
      <p>用户增长 · 活跃度 · 内容趋势</p>
    </div>
  )
}
