import { api } from '@/lib/api'
import Cookies from 'js-cookie'
import { useRouter } from 'next/navigation'
import { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'

export interface User {
  id: number
  email: string
  firstName: string
  lastName: string
  userType: 'PATIENT' | 'DOCTOR' | 'ADMIN'
}

export interface AuthContextType {
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  const isAuthenticated = !!user && !!token

  useEffect(() => {
    // Check for existing token in cookies
    const savedToken = Cookies.get('auth_token')
    const savedUser = Cookies.get('user_data')

    if (savedToken && savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setToken(savedToken)
        setUser(userData)
        api.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`
      } catch (error) {
        console.error('Error parsing saved user data:', error)
        Cookies.remove('auth_token')
        Cookies.remove('user_data')
      }
    }

    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true)
      const response = await api.post('/auth/login', { email, password })

      const { access_token, user: userData } = response.data

      // Save to state
      setToken(access_token)
      setUser(userData)

      // Save to cookies
      Cookies.set('auth_token', access_token, { expires: 1 }) // 1 day
      Cookies.set('user_data', JSON.stringify(userData), { expires: 1 })

      // Set default authorization header
      api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`

      toast.success(`Welcome back, ${userData.firstName}!`)
      return true
    } catch (error: any) {
      console.error('Login error:', error)
      const message = error.response?.data?.message || 'Login failed'
      toast.error(message)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    Cookies.remove('auth_token')
    Cookies.remove('user_data')
    delete api.defaults.headers.common['Authorization']
    toast.success('Logged out successfully')
    router.push('/login')
  }

  const value: AuthContextType = {
    user,
    token,
    login,
    logout,
    isLoading,
    isAuthenticated,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
