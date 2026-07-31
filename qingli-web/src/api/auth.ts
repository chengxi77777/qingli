import request from '@/utils/request'

interface AuthResult {
  token: string
  userId: string
  nickname: string
}

export interface MajorItem { id: number; name: string }
export interface ClassItem { id: number; name: string; majorId: number; grade: number }
export interface GradeItem { id: number; year: number }

export const login = (username: string, password: string) =>
  request.post<unknown, AuthResult>('/auth/login', { username, password })

export const register = (data: {
  username: string; password: string; nickname?: string
  studentId: string; majorId: number; classId: number; grade: number
}) => request.post<unknown, AuthResult>('/auth/register', data)

export const getMajors = () =>
  request.get<unknown, MajorItem[]>('/public/majors')

export const getGrades = () =>
  request.get<unknown, GradeItem[]>('/public/grades')

export const getClasses = (majorId?: number, grade?: number) => {
  const params = new URLSearchParams()
  if (majorId) params.append('majorId', String(majorId))
  if (grade) params.append('grade', String(grade))
  return request.get<unknown, ClassItem[]>(`/public/classes?${params}`)
}
