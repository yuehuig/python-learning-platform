import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  clearError: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      login: async (email, _password) => {
        set({ isLoading: true, error: null })
        try {
          // 模拟登录请求
          await new Promise(resolve => setTimeout(resolve, 1000))
          // 模拟登录成功
          const user: User = {
            id: '1',
            name: '测试用户',
            email: email
          }
          set({ user, isAuthenticated: true, isLoading: false })
        } catch (error) {
          set({ error: '登录失败，请检查邮箱和密码', isLoading: false })
        }
      },
      register: async (name, email, _password) => {
        set({ isLoading: true, error: null })
        try {
          // 模拟注册请求
          await new Promise(resolve => setTimeout(resolve, 1000))
          // 模拟注册成功并自动登录
          const user: User = {
            id: '1',
            name: name,
            email: email
          }
          set({ user, isAuthenticated: true, isLoading: false })
        } catch (error) {
          set({ error: '注册失败，请稍后重试', isLoading: false })
        }
      },
      logout: () => {
        set({ user: null, isAuthenticated: false })
      },
      clearError: () => {
        set({ error: null })
      }
    }),
    {
      name: 'auth-storage', // 存储名称
    }
  )
)