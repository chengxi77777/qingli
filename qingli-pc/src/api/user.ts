import request from '@/utils/request'

export interface UserInfo {
  id: string
  username: string
  nickname: string
  avatarUrl: string
  phone: string
  studentId: string
  majorName: string
  className: string
  grade: number
  school: string
  bio: string
}

export const getMyInfo = () =>
  request.get<unknown, UserInfo>('/user/me')

export const updateMyInfo = (data: Partial<UserInfo>) =>
  request.put<unknown, UserInfo>('/user/me', data)
