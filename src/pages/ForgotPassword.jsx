import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMail, FiArrowRight, FiCheckCircle } from 'react-icons/fi'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    // simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))
    setLoading(false)
    setSuccess(true)
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-dark-50 dark:bg-dark-950 p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />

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
            <h2 className="text-2xl font-display font-bold text-dark-900 dark:text-white">Reset Password</h2>
            <p className="text-sm text-dark-500 mt-1">We'll email you a link to reset your password</p>
          </div>

          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 space-y-4"
            >
              <FiCheckCircle className="w-16 h-16 text-emerald-500 mx-auto" />
              <div>
                <h3 className="text-lg font-bold text-dark-900 dark:text-white">Reset Link Sent</h3>
                <p className="text-sm text-dark-500 mt-1">
                  We've sent an email to <strong className="text-dark-700 dark:text-dark-300">{email}</strong> with instructions to reset your password.
                </p>
              </div>
              <Link to="/login" className="btn-primary w-full justify-center !py-3">
                Back to Login
              </Link>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-dark-600 dark:text-dark-400 uppercase tracking-wider mb-1.5">Email Address</label>
                <div className="relative">
                  <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-4 h-4" />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field pl-10 text-sm"
                  />
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full justify-center !py-3">
                {loading ? 'Sending...' : 'Send Reset Link'}
                <FiArrowRight className="w-4 h-4" />
              </button>

              <p className="text-sm text-dark-500 text-center mt-6">
                Remember your password?{' '}
                <Link to="/login" className="text-pink-500 font-semibold hover:underline">Log In</Link>
              </p>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  )
}
