import { useEffect, useRef, useState } from 'react'
import { RiCloseLine, RiUploadLine } from 'react-icons/ri'
import * as XLSX from 'xlsx'
import request from '@/utils/request'
import './Academic.css'

interface Major { id: number; name: string }
interface GradeItem { id: number; year: number }
interface ClassItem { id: number; name: string; majorId: number; grade: number }

export default function Academic() {
  const [majors, setMajors] = useState<Major[]>([])
  const [grades, setGrades] = useState<GradeItem[]>([])
  const [classes, setClasses] = useState<ClassItem[]>([])
  const [newMajor, setNewMajor] = useState('')
  const [newGrade, setNewGrade] = useState('')
  const [newClass, setNewClass] = useState('')
  const [classMajorId, setClassMajorId] = useState<number | ''>('')
  const [classGrade, setClassGrade] = useState<number | ''>('')
  const [filterMajorId, setFilterMajorId] = useState<number | ''>('')
  const [adding, setAdding] = useState(false)
  const [importMsg, setImportMsg] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const [importTarget, setImportTarget] = useState<'majors' | 'grades' | 'classes'>('majors')

  const fetchMajors = async () => {
    const data = await request.get('/admin/academic/majors') as unknown as Major[]
    setMajors(data)
  }
  const fetchGrades = async () => {
    const data = await request.get('/admin/academic/grades') as unknown as GradeItem[]
    setGrades(data)
  }
  const fetchClasses = async (majorId?: number) => {
    const url = majorId ? `/admin/academic/classes?majorId=${majorId}` : '/admin/academic/classes'
    const data = await request.get(url) as unknown as ClassItem[]
    setClasses(data)
  }

  useEffect(() => { fetchMajors(); fetchGrades(); fetchClasses() }, [])

  // ===== 单条添加 =====
  const handleAddMajor = async () => {
    if (!newMajor.trim()) return
    setAdding(true)
    try {
      await request.post('/admin/academic/majors', { name: newMajor.trim() })
      setNewMajor('')
      fetchMajors()
    } finally { setAdding(false) }
  }
  const handleDeleteMajor = async (id: number) => {
    if (!confirm('确定删除该专业？')) return
    await request.delete(`/admin/academic/majors/${id}`)
    fetchMajors(); fetchClasses(filterMajorId || undefined)
  }
  const handleAddGrade = async () => {
    const year = parseInt(newGrade)
    if (!year || year < 2000 || year > 2100) return
    setAdding(true)
    try {
      await request.post('/admin/academic/grades', { year })
      setNewGrade('')
      fetchGrades()
    } finally { setAdding(false) }
  }
  const handleDeleteGrade = async (id: number) => {
    if (!confirm('确定删除该年级？')) return
    await request.delete(`/admin/academic/grades/${id}`)
    fetchGrades()
  }
  const handleAddClass = async () => {
    if (!newClass.trim() || !classMajorId || !classGrade) return
    setAdding(true)
    try {
      await request.post('/admin/academic/classes', {
        name: newClass.trim(), majorId: classMajorId, grade: classGrade,
      })
      setNewClass('')
      fetchClasses(filterMajorId || undefined)
    } finally { setAdding(false) }
  }
  const handleDeleteClass = async (id: number) => {
    if (!confirm('确定删除该班级？')) return
    await request.delete(`/admin/academic/classes/${id}`)
    fetchClasses(filterMajorId || undefined)
  }
  const handleFilterChange = (majorId: number | '') => {
    setFilterMajorId(majorId)
    fetchClasses(majorId || undefined)
  }

  // ===== Excel 导入 =====
  const triggerImport = (target: 'majors' | 'grades' | 'classes') => {
    setImportTarget(target)
    setImportMsg('')
    fileRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    e.target.value = '' // 允许重复选同一文件
    try {
      const buf = await file.arrayBuffer()
      const wb = XLSX.read(buf, { type: 'array' })
      const ws = wb.Sheets[wb.SheetNames[0]]
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws)
      if (rows.length === 0) { setImportMsg('Excel 为空'); return }

      if (importTarget === 'majors') {
        const names = rows.map((r) => String(r['专业名称'] ?? r[Object.keys(r)[0]] ?? '')).filter(Boolean)
        if (names.length === 0) { setImportMsg('未找到有效数据，请确保有"专业名称"列'); return }
        const res = await request.post('/admin/academic/import/majors', names) as unknown as { success: number; skip: number }
        setImportMsg(`导入完成：成功 ${res.success} 条，跳过 ${res.skip} 条（已存在）`)
        fetchMajors()
      } else if (importTarget === 'grades') {
        const years = rows.map((r) => Number(r['年级'] ?? r[Object.keys(r)[0]])).filter((y) => y >= 2000 && y <= 2100)
        if (years.length === 0) { setImportMsg('未找到有效数据，请确保有"年级"列'); return }
        const res = await request.post('/admin/academic/import/grades', years) as unknown as { success: number; skip: number }
        setImportMsg(`导入完成：成功 ${res.success} 条，跳过 ${res.skip} 条（已存在）`)
        fetchGrades()
      } else {
        const items = rows.map((r) => ({
          majorName: String(r['专业名称'] ?? ''),
          className: String(r['班级名称'] ?? ''),
          grade: Number(r['年级'] ?? 0),
        })).filter((i) => i.majorName && i.className && i.grade)
        if (items.length === 0) { setImportMsg('未找到有效数据，请确保有"专业名称""年级""班级名称"列'); return }
        const res = await request.post('/admin/academic/import/classes', items) as unknown as { success: number; errors: string[] }
        const msg = `导入完成：成功 ${res.success} 条`
        setImportMsg(res.errors.length > 0 ? `${msg}，${res.errors.length} 条失败：${res.errors.slice(0, 3).join('；')}` : msg)
        fetchClasses(filterMajorId || undefined)
      }
    } catch (err: unknown) {
      setImportMsg(err instanceof Error ? err.message : '导入失败')
    }
  }

  return (
    <div className="academic-page">
      <h2>专业班级管理</h2>
      <input ref={fileRef} type="file" accept=".xlsx,.xls" style={{ display: 'none' }} onChange={handleFileChange} />
      {importMsg && <div className="import-msg">{importMsg}</div>}

      {/* 专业管理 */}
      <div className="academic-section">
        <div className="section-header">
          <h3>专业列表</h3>
          <div className="add-row">
            <input className="add-input" placeholder="输入专业名称" value={newMajor}
              onChange={(e) => setNewMajor(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddMajor()} />
            <button className="add-btn" onClick={handleAddMajor} disabled={adding || !newMajor.trim()}>添加专业</button>
            <button className="import-btn" onClick={() => triggerImport('majors')} title="从 Excel 导入">
              <RiUploadLine size={14} /> 导入
            </button>
          </div>
        </div>
        {majors.length === 0 ? <div className="empty-tip">暂无专业，请先添加</div> : (
          <div className="item-list">
            {majors.map((m) => (
              <div key={m.id} className="item-tag">
                <span>{m.name}</span>
                <button className="tag-delete" onClick={() => handleDeleteMajor(m.id)} title="删除">
                  <RiCloseLine size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
        <div className="import-hint">Excel 格式：第一列"专业名称"</div>
      </div>

      {/* 年级管理 */}
      <div className="academic-section">
        <div className="section-header">
          <h3>年级列表</h3>
          <div className="add-row">
            <input className="add-input" placeholder="输入年份，如 2025" value={newGrade}
              onChange={(e) => setNewGrade(e.target.value.replace(/\D/g, ''))}
              onKeyDown={(e) => e.key === 'Enter' && handleAddGrade()} />
            <button className="add-btn" onClick={handleAddGrade}
              disabled={adding || !newGrade || parseInt(newGrade) < 2000}>添加年级</button>
            <button className="import-btn" onClick={() => triggerImport('grades')} title="从 Excel 导入">
              <RiUploadLine size={14} /> 导入
            </button>
          </div>
        </div>
        {grades.length === 0 ? <div className="empty-tip">暂无年级，请先添加</div> : (
          <div className="item-list">
            {grades.map((g) => (
              <div key={g.id} className="item-tag">
                <span>{g.year}级</span>
                <button className="tag-delete" onClick={() => handleDeleteGrade(g.id)} title="删除">
                  <RiCloseLine size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
        <div className="import-hint">Excel 格式：第一列"年级"（如 2024）</div>
      </div>

      {/* 班级管理 */}
      <div className="academic-section">
        <div className="section-header">
          <h3>班级列表</h3>
          <div className="add-row">
            <select className="add-select" value={classMajorId}
              onChange={(e) => setClassMajorId(e.target.value ? Number(e.target.value) : '')}>
              <option value="">选择专业</option>
              {majors.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
            <select className="add-select" value={classGrade}
              onChange={(e) => setClassGrade(e.target.value ? Number(e.target.value) : '')}>
              <option value="">选择年级</option>
              {grades.map((g) => <option key={g.id} value={g.year}>{g.year}级</option>)}
            </select>
            <input className="add-input" placeholder="班级名称" value={newClass}
              onChange={(e) => setNewClass(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddClass()} />
            <button className="add-btn" onClick={handleAddClass}
              disabled={adding || !newClass.trim() || !classMajorId || !classGrade}>添加班级</button>
            <button className="import-btn" onClick={() => triggerImport('classes')} title="从 Excel 导入">
              <RiUploadLine size={14} /> 导入
            </button>
          </div>
        </div>
        <div className="class-filters">
          <select className="add-select" value={filterMajorId}
            onChange={(e) => handleFilterChange(e.target.value ? Number(e.target.value) : '')}>
            <option value="">全部专业</option>
            {majors.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        {classes.length === 0 ? <div className="empty-tip">暂无班级数据</div> : (
          <table className="class-table">
            <thead>
              <tr><th>班级名称</th><th>所属专业</th><th>年级</th><th>操作</th></tr>
            </thead>
            <tbody>
              {classes.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{majors.find((m) => m.id === c.majorId)?.name ?? '-'}</td>
                  <td>{c.grade}级</td>
                  <td><button className="delete-btn" onClick={() => handleDeleteClass(c.id)}>删除</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div className="import-hint">Excel 格式：三列 "专业名称" "年级" "班级名称"（专业需先存在）</div>
      </div>
    </div>
  )
}
