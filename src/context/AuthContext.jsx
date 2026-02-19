import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)
const STORAGE_KEY = 'netflix_auth_users'
const CURRENT_USER_KEY = 'netflix_current_user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Load persisted user on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CURRENT_USER_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        setUser(parsed)
      }
    } catch (e) {
      console.error('Failed to restore auth state:', e)
    } finally {
      setLoading(false)
    }
  }, [])

  const getUsers = () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  }

  const signup = (name, email, password) => {
    const users = getUsers()
    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (exists) {
      return { success: false, error: 'Email already registered' }
    }
    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password, // In production, always hash passwords
      createdAt: new Date().toISOString(),
    }
    users.push(newUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
    const { password: _, ...safe } = newUser
    setUser(safe)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safe))
    return { success: true }
  }

  const login = (email, password, rememberMe = false) => {
    const users = getUsers()
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (!found) {
      return { success: false, error: 'Invalid email or password' }
    }
    const { password: _, ...safe } = found
    setUser(safe)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safe))
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(CURRENT_USER_KEY)
  }

  const value = {
    user,
    loading,
    signup,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
