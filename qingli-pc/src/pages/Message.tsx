import { RiChat3Line } from 'react-icons/ri'
import './Placeholder.css'

export default function Message() {
  return (
    <div className="placeholder-page">
      <div className="placeholder-icon"><RiChat3Line size={32} /></div>
      <h2>消息中心</h2>
      <p>暂无新消息</p>
    </div>
  )
}
