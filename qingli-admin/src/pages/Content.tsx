import { RiFileListLine } from 'react-icons/ri'
import './Placeholder.css'

export default function Content() {
  return (
    <div className="admin-placeholder">
      <div className="ph-icon"><RiFileListLine size={28} /></div>
      <h2>内容管理</h2>
      <p>帖子管理 · 评论管理 · 二手商品</p>
    </div>
  )
}
