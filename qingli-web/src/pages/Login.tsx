import { useState, useEffect, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { login, register, getMajors, getClasses, getGrades, type MajorItem, type ClassItem, type GradeItem } from '@/api/auth'
import { useUserStore } from '@/store/useUserStore'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()
  const userLogin = useUserStore((s) => s.login)
  const [isRegister, setIsRegister] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [nickname, setNickname] = useState('')
  const [studentId, setStudentId] = useState('')
  const [majorId, setMajorId] = useState<number>(0)
  const [grade, setGrade] = useState<number>(0)
  const [classId, setClassId] = useState<number>(0)
  const [majors, setMajors] = useState<MajorItem[]>([])
  const [grades, setGrades] = useState<GradeItem[]>([])
  const [classes, setClasses] = useState<ClassItem[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isRegister) {
      getMajors().then(setMajors).catch(() => {})
      getGrades().then(setGrades).catch(() => {})
    }
  }, [isRegister])

  useEffect(() => {
    if (majorId && grade) {
      getClasses(majorId, grade).then(setClasses).catch(() => {})
      setClassId(0)
    } else {
      setClasses([])
    }
  }, [majorId, grade])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (isRegister && (!studentId || !majorId || !classId || !grade)) {
      setError('请填写完整注册信息')
      return
    }
    setLoading(true)
    try {
      const data = isRegister
        ? await register({ username, password, nickname: nickname || undefined, studentId, majorId, classId, grade })
        : await login(username, password)
      userLogin({ token: data.token, userId: data.userId, nickname: data.nickname })
      navigate('/', { replace: true })
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '操作失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>{isRegister ? '注册账号' : '登录青鲤'}</h2>
        <div className="login-subtitle">{isRegister ? '创建你的青鲤账号' : '欢迎回来'}</div>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-item">
            <label>用户名</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
              placeholder="请输入用户名" autoComplete="username" />
          </div>
          <div className="form-item">
            <label>密码</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder={isRegister ? '至少6位' : '请输入密码'}
              autoComplete={isRegister ? 'new-password' : 'current-password'} />
          </div>
          {isRegister && (
            <>
              <div className="form-item">
                <label>昵称（选填）</label>
                <input type="text" value={nickname} onChange={(e) => setNickname(e.target.value)}
                  placeholder="给自己取个名字" />
              </div>
              <div className="form-item">
                <label>学号</label>
                <input type="text" value={studentId} onChange={(e) => setStudentId(e.target.value)}
                  placeholder="请输入学号" />
              </div>
              <div className="form-item">
                <label>专业</label>
                <select value={majorId} onChange={(e) => setMajorId(Number(e.target.value))}>
                  <option value={0}>请选择专业</option>
                  {majors.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
                </select>
              </div>
              <div className="form-item">
                <label>年级</label>
                <select value={grade} onChange={(e) => setGrade(Number(e.target.value))}>
                  <option value={0}>请选择年级</option>
                  {grades.map((g) => <option key={g.id} value={g.year}>{g.year}级</option>)}
                </select>
              </div>
              <div className="form-item">
                <label>班级</label>
                <select value={classId} onChange={(e) => setClassId(Number(e.target.value))}>
                  <option value={0}>请选择班级</option>
                  {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </>
          )}
          {error && <div className="login-error">{error}</div>}
          <button type="submit" className="login-submit" disabled={loading || !username || !password}>
            {loading ? '请稍候...' : isRegister ? '注 册' : '登 录'}
          </button>
        </form>
        <div className="login-switch">
          {isRegister ? '已有账号？' : '没有账号？'}
          <span onClick={() => { setIsRegister(!isRegister); setError('') }}>
            {isRegister ? '去登录' : '去注册'}
          </span>
        </div>
      </div>
    </div>
  )
}
