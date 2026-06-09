import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext()

const mockUsers = {
  student: {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    role: 'student',
    avatar: null,
    bio: 'Passionate learner exploring web development and design.',
    enrolledCourses: ['1', '3', '5', '7'],
    completedCourses: ['2', '4'],
    wishlist: ['6', '8'],
    certificates: ['2', '4'],
    joinDate: '2024-03-15',
  },
  instructor: {
    id: '10',
    name: 'Alex Chen',
    email: 'alex@example.com',
    role: 'instructor',
    avatar: null,
    bio: 'Senior developer & educator with 10+ years of experience.',
    courses: ['1', '2', '3'],
    totalStudents: 12450,
    totalRevenue: 84500,
    rating: 4.8,
    joinDate: '2023-01-10',
  },
  admin: {
    id: '100',
    name: 'Admin User',
    email: 'admin@edupink.com',
    role: 'admin',
    avatar: null,
    joinDate: '2023-01-01',
  },
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('edupink-user')
    return saved ? JSON.parse(saved) : null
  })
  const [loading, setLoading] = useState(false)

  const login = useCallback(async (email, password, role = 'student') => {
    setLoading(true)
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))
    const userData = mockUsers[role] || mockUsers.student
    setUser({ ...userData, email })
    localStorage.setItem('edupink-user', JSON.stringify({ ...userData, email }))
    setLoading(false)
    return userData
  }, [])

  const register = useCallback(async (userData) => {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 800))
    const newUser = {
      ...mockUsers.student,
      ...userData,
      id: Date.now().toString(),
      enrolledCourses: [],
      completedCourses: [],
      wishlist: [],
      certificates: [],
      joinDate: new Date().toISOString(),
    }
    setUser(newUser)
    localStorage.setItem('edupink-user', JSON.stringify(newUser))
    setLoading(false)
    return newUser
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('edupink-user')
  }, [])

  const updateProfile = useCallback((updates) => {
    setUser(prev => {
      const updated = { ...prev, ...updates }
      localStorage.setItem('edupink-user', JSON.stringify(updated))
      return updated
    })
  }, [])

  // Quick login helpers for demo
  const loginAsStudent = () => login('sarah@example.com', 'password', 'student')
  const loginAsInstructor = () => login('alex@example.com', 'password', 'instructor')
  const loginAsAdmin = () => login('admin@edupink.com', 'password', 'admin')

  return (
    <AuthContext.Provider value={{
      user, loading, login, register, logout, updateProfile,
      loginAsStudent, loginAsInstructor, loginAsAdmin,
      isAuthenticated: !!user,
      isStudent: user?.role === 'student',
      isInstructor: user?.role === 'instructor',
      isAdmin: user?.role === 'admin',
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
