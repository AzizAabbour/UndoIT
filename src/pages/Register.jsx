import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiUser, FiMail, FiLock, FiArrowRight, FiCheckCircle } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register, loading } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student') // 'student' or 'instructor'
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!name || !email || !password) {
      setError('Please fill in all fields')
      return
    }
    try {
      await register({ name, email, role })
      setSuccess(true)
      setTimeout(() => {
        const redirectPath = role === 'instructor' ? '/instructor' : '/dashboard'
        navigate(redirectPath)
      }, 1500)
    } catch (err) {
      setError('Registration failed. Please try again.')
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-dark-50 dark:bg-dark-950 p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-pink-600/10 rounded-full blur-[120px] pointer-events-none" />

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
            <h2 className="text-2xl font-display font-bold text-dark-900 dark:text-white">Create Account</h2>
            <p className="text-sm text-dark-500 mt-1">Join our community of learners and educators</p>
          </div>

          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-3"
            >
              <FiCheckCircle className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
              <h3 className="text-xl font-bold text-dark-900 dark:text-white">Registration Successful!</h3>
              <p className="text-sm text-dark-500">Redirecting to your dashboard...</p>
            </motion.div>
          ) : (
            <>
              {error && (
                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-xs text-center">
                  {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Role Switcher */}
                <div className="grid grid-cols-2 gap-2 p-1.5 bg-dark-100 dark:bg-dark-800 rounded-xl mb-4">
                  <button
                    type="button"
                    onClick={() => setRole('student')}
                    className={`py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                      role === 'student'
                        ? 'bg-white dark:bg-dark-900 text-pink-500 shadow-sm'
                        : 'text-dark-600 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white'
                    }`}
                  >
                    I'm a Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('instructor')}
                    className={`py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                      role === 'instructor'
                        ? 'bg-white dark:bg-dark-900 text-pink-500 shadow-sm'
                        : 'text-dark-600 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white'
                    }`}
                  >
                    I'm an Instructor
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark-600 dark:text-dark-400 uppercase tracking-wider mb-1.5">Full Name</label>
                  <div className="relative">
                    <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-field pl-10 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark-600 dark:text-dark-400 uppercase tracking-wider mb-1.5">Email Address</label>
                  <div className="relative">
                    <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-4 h-4" />
                    <input
                      type="email"
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input-field pl-10 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark-600 dark:text-dark-400 uppercase tracking-wider mb-1.5">Password</label>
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

                <div className="text-xs text-dark-500 leading-relaxed mt-2">
                  By signing up, you agree to our <Link to="#" className="text-pink-500 hover:underline">Terms of Service</Link> and <Link to="#" className="text-pink-500 hover:underline">Privacy Policy</Link>.
                </div>

                <button type="submit" disabled={loading} className="btn-primary w-full justify-center !py-3 mt-4">
                  {loading ? 'Creating Account...' : 'Sign Up'}
                  <FiArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Login Link */}
              <p className="text-sm text-dark-500 text-center mt-6">
                Already have an account?{' '}
                <Link to="/login" className="text-pink-500 font-semibold hover:underline">Log In</Link>
              </p>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}
