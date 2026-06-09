import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMail, FiLock, FiArrowRight, FiGithub, FiAlertCircle } from 'react-icons/fi'
import { FcGoogle } from 'react-icons/fc'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login, loginAsStudent, loginAsInstructor, loginAsAdmin, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }
    try {
      // Determine role based on email context for demo purposes
      let role = 'student'
      if (email.includes('instructor')) role = 'instructor'
      if (email.includes('admin')) role = 'admin'
      
      await login(email, password, role)
      navigate(from, { replace: true })
    } catch (err) {
      setError('Invalid credentials. For testing, use student@example.com, instructor@example.com, or admin@edupink.com')
    }
  }

  const handleDemoLogin = async (role) => {
    setError('')
    try {
      if (role === 'student') await loginAsStudent()
      if (role === 'instructor') await loginAsInstructor()
      if (role === 'admin') await loginAsAdmin()
      navigate(from, { replace: true })
    } catch (err) {
      setError('Failed to login')
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-dark-50 dark:bg-dark-950 p-4 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-600/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="card p-8 shadow-glass bg-white/80 dark:bg-dark-900/80 backdrop-blur-md">
          {/* Header */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center shadow-pink">
                <span className="text-white font-bold text-base">E</span>
              </div>
              <span className="font-display font-bold text-lg text-dark-900 dark:text-white">
                Edu<span className="text-pink-500">Pink</span>
              </span>
            </Link>
            <h2 className="text-2xl font-display font-bold text-dark-900 dark:text-white">Welcome Back</h2>
            <p className="text-sm text-dark-500 mt-1">Start learning and mastering new skills today</p>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-xs flex items-center gap-2">
              <FiAlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-dark-600 dark:text-dark-400 uppercase tracking-wider mb-1.5">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-4 h-4" />
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10 text-sm"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-semibold text-dark-600 dark:text-dark-400 uppercase tracking-wider">Password</label>
                <Link to="/forgot-password" className="text-xs text-pink-500 hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-4 h-4" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10 text-sm"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center !py-3 mt-2">
              {loading ? 'Signing In...' : 'Sign In'}
              <FiArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Social Signin */}
          <div className="relative my-6 text-center">
            <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-b border-dark-200 dark:border-dark-800"></span>
            <span className="relative px-3 bg-white dark:bg-dark-900 text-xs text-dark-400">Or continue with</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleDemoLogin('student')}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-dark-200 dark:border-dark-800 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors text-sm text-dark-700 dark:text-dark-200"
            >
              <FcGoogle className="w-5 h-5" /> Google
            </button>
            <button
              onClick={() => handleDemoLogin('student')}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-dark-200 dark:border-dark-800 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors text-sm text-dark-700 dark:text-dark-200"
            >
              <FiGithub className="w-5 h-5" /> GitHub
            </button>
          </div>

          {/* Demo Logins */}
          <div className="mt-6 p-4 rounded-xl bg-pink-500/5 border border-pink-500/10">
            <p className="text-xs font-semibold text-pink-500 mb-2">Try Demo Accounts:</p>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => handleDemoLogin('student')} className="px-3 py-1 rounded bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 text-xs font-medium text-dark-700 dark:text-dark-300 hover:border-pink-500 transition-colors">
                Student Demo
              </button>
              <button onClick={() => handleDemoLogin('instructor')} className="px-3 py-1 rounded bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 text-xs font-medium text-dark-700 dark:text-dark-300 hover:border-pink-500 transition-colors">
                Instructor Demo
              </button>
              <button onClick={() => handleDemoLogin('admin')} className="px-3 py-1 rounded bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 text-xs font-medium text-dark-700 dark:text-dark-300 hover:border-pink-500 transition-colors">
                Admin Demo
              </button>
            </div>
          </div>

          {/* Sign Up Link */}
          <p className="text-sm text-dark-500 text-center mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-pink-500 font-semibold hover:underline">Sign Up</Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
