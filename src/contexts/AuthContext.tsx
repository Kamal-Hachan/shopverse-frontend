import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import apiService from '../services/api'

interface User {
  id: number
  username: string
  email: string
  fullName: string
  role: 'SUPER_ADMIN' | 'ADMIN' | 'CASHIER' | 'INVENTORY_MANAGER'
  shopId: number | null
}

interface AuthContextType {
  user: User | null
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    // Check if user is already logged in on app start
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (token && userData) {
      try {
        apiService.setAuthToken(token)
        const parsedUser = JSON.parse(userData)
        setUser(parsedUser)
      } catch (error) {
        console.error('Error parsing stored user data:', error)
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      setLoading(true)
      const response = await apiService.login({ username, password })
      
      if (response && response.token) {
        const user: User = {
          id: response.id,
          username: response.username,
          email: response.email,
          fullName: response.fullName,
          role: response.role,
          shopId: response.shopId
        }
        setUser(user)
        
        // Store user data in localStorage for persistence
        localStorage.setItem('user', JSON.stringify(user))
        
        // Navigate based on role
        switch (user.role) {
          case 'SUPER_ADMIN':
            navigate('/super-admin')
            break
          case 'ADMIN':
            navigate('/admin')
            break
          case 'CASHIER':
            navigate('/cashier')
            break
          case 'INVENTORY_MANAGER':
            navigate('/inventory')
            break
          default:
            console.warn('Unknown role:', user.role)
            navigate('/dashboard')
        }
        
        return true
      }
    } catch (error) {
      console.error('Login failed:', error)
    } finally {
      setLoading(false)
    }
    return false
  }

  const logout = () => {
    apiService.logout()
    localStorage.removeItem('user')
    setUser(null)
    navigate('/login')
  }

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    loading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
