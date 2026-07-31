import { create } from 'zustand'
import { getMyInfo, type UserInfo } from '@/api/user'

interface UserState {
  token: string
  userId: string
  nickname: string
  isLoggedIn: boolean
  userInfo: UserInfo | null
  login: (data: { token: string; userId: string; nickname: string }) => void
  logout: () => void
  loadFromStorage: () => void
  fetchUserInfo: () => Promise<void>
}

export const useUserStore = create<UserState>((set, get) => ({
  token: '',
  userId: '',
  nickname: '',
  isLoggedIn: false,
  userInfo: null,

  login: (data) => {
    localStorage.setItem('token', data.token)
    localStorage.setItem('userId', data.userId)
    set({ token: data.token, userId: data.userId, nickname: data.nickname, isLoggedIn: true })
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
    set({ token: '', userId: '', nickname: '', isLoggedIn: false, userInfo: null })
  },

  loadFromStorage: () => {
    const token = localStorage.getItem('token')
    const userId = localStorage.getItem('userId')
    if (token && userId) {
      set({ token, userId, isLoggedIn: true })
    }
  },

  fetchUserInfo: async () => {
    const { isLoggedIn } = get()
    if (!isLoggedIn) return
    try {
      const info = await getMyInfo()
      set({ userInfo: info, nickname: info.nickname || '' })
    } catch {
      console.error('获取用户信息失败')
    }
  },
}))
