import { useState, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiShoppingCart, FiBell, FiMenu, FiX, FiSun, FiMoon, FiChevronDown, FiUser, FiBookOpen, FiHeart, FiLogOut, FiGrid, FiAward } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useNotifications } from '../../context/NotificationContext'
import { useClickOutside, useScrollPosition } from '../../hooks/useUtils'
import { getInitials, getAvatarColor } from '../../utils/helpers'

export default function Navbar() {
  const { darkMode, toggleTheme } = useTheme()
  const { user, isAuthenticated, logout } = useAuth()
  const { count: cartCount } = useCart()
  const { unreadCount } = useNotifications()
  const scrollY = useScrollPosition()
  const navigate = useNavigate()
  const location = useLocation()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const profileRef = useRef(null)
  useClickOutside(profileRef, () => setProfileOpen(false))

  const isScrolled = scrollY > 20
  const isLanding = location.pathname === '/'
  const isTransparent = isLanding && !isScrolled && !mobileOpen

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setSearchOpen(false)
    }
  }

  const navLinks = [
    { label: 'Courses', path: '/courses' },
    { label: 'Categories', path: '/courses?view=categories' },
    { label: 'Instructors', path: '/courses?view=instructors' },
  ]

  const getDashboardPath = () => {
    if (user?.role === 'admin') return '/admin'
    if (user?.role === 'instructor') return '/instructor'
    return '/dashboard'
  }

  return (
    <>
      <motion.nav
        initial={false}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent'
            : 'glass-strong shadow-sm'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center shadow-pink">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className={`font-display font-bold text-xl ${isTransparent ? 'text-white' : 'text-dark-900 dark:text-white'}`}>
                Edu<span className="text-pink-500">Pink</span>
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isTransparent
                      ? 'text-white/80 hover:text-white hover:bg-white/10'
                      : 'text-dark-600 dark:text-dark-300 hover:text-dark-900 dark:hover:text-white hover:bg-dark-100 dark:hover:bg-dark-800'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop Search */}
            <div className="hidden lg:flex flex-1 max-w-md mx-6">
              <form onSubmit={handleSearch} className="relative w-full">
                <FiSearch className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isTransparent ? 'text-white/60' : 'text-dark-400'}`} />
                <input
                  type="text"
                  placeholder="Search for courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all ${
                    isTransparent
                      ? 'bg-white/10 border border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/30'
                      : 'input-field'
                  }`}
                />
              </form>
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`p-2.5 rounded-xl transition-colors ${
                  isTransparent
                    ? 'text-white/70 hover:text-white hover:bg-white/10'
                    : 'text-dark-500 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
                }`}
                aria-label="Toggle theme"
              >
                {darkMode ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
              </button>

              {isAuthenticated ? (
                <>
                  {/* Notifications */}
                  <Link
                    to="/notifications"
                    className={`relative p-2.5 rounded-xl transition-colors ${
                      isTransparent
                        ? 'text-white/70 hover:text-white hover:bg-white/10'
                        : 'text-dark-500 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
                    }`}
                  >
                    <FiBell className="w-5 h-5" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {unreadCount}
                      </span>
                    )}
                  </Link>

                  {/* Cart */}
                  <Link
                    to="/cart"
                    className={`relative p-2.5 rounded-xl transition-colors ${
                      isTransparent
                        ? 'text-white/70 hover:text-white hover:bg-white/10'
                        : 'text-dark-500 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
                    }`}
                  >
                    <FiShoppingCart className="w-5 h-5" />
                    {cartCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {cartCount}
                      </span>
                    )}
                  </Link>

                  {/* Profile Dropdown */}
                  <div className="relative" ref={profileRef}>
                    <button
                      onClick={() => setProfileOpen(!profileOpen)}
                      className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
                    >
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${getAvatarColor(user?.name)} flex items-center justify-center`}>
                        <span className="text-white text-xs font-bold">{getInitials(user?.name)}</span>
                      </div>
                      <FiChevronDown className={`w-4 h-4 transition-transform ${profileOpen ? 'rotate-180' : ''} ${isTransparent ? 'text-white/70' : 'text-dark-400'}`} />
                    </button>

                    <AnimatePresence>
                      {profileOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-2 w-64 py-2 card shadow-lg z-50"
                        >
                          <div className="px-4 py-3 border-b border-dark-100 dark:border-dark-700">
                            <p className="font-semibold text-dark-900 dark:text-white">{user?.name}</p>
                            <p className="text-sm text-dark-500">{user?.email}</p>
                          </div>
                          <div className="py-1">
                            <Link to={getDashboardPath()} onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-dark-600 dark:text-dark-300 hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-colors">
                              <FiGrid className="w-4 h-4" /> Dashboard
                            </Link>
                            <Link to="/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-dark-600 dark:text-dark-300 hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-colors">
                              <FiUser className="w-4 h-4" /> My Profile
                            </Link>
                            <Link to="/dashboard" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-dark-600 dark:text-dark-300 hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-colors">
                              <FiBookOpen className="w-4 h-4" /> My Courses
                            </Link>
                            <Link to="/wishlist" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-dark-600 dark:text-dark-300 hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-colors">
                              <FiHeart className="w-4 h-4" /> Wishlist
                            </Link>
                            <Link to="/certificates" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-dark-600 dark:text-dark-300 hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-colors">
                              <FiAward className="w-4 h-4" /> Certificates
                            </Link>
                          </div>
                          <div className="border-t border-dark-100 dark:border-dark-700 pt-1">
                            <button
                              onClick={() => { logout(); setProfileOpen(false); navigate('/') }}
                              className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                            >
                              <FiLogOut className="w-4 h-4" /> Sign Out
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                      isTransparent
                        ? 'text-white hover:bg-white/10'
                        : 'text-dark-600 dark:text-dark-300 hover:bg-dark-100 dark:hover:bg-dark-800'
                    }`}
                  >
                    Log In
                  </Link>
                  <Link to="/register" className="btn-primary !py-2 !px-5 !text-sm">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg ${isTransparent ? 'text-white/70' : 'text-dark-500 dark:text-dark-400'}`}
              >
                {darkMode ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`p-2 rounded-lg ${isTransparent ? 'text-white' : 'text-dark-700 dark:text-dark-200'}`}
              >
                {mobileOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden glass-strong border-t border-dark-100 dark:border-dark-700"
            >
              <div className="container-custom py-4 space-y-3">
                <form onSubmit={handleSearch} className="relative">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                  <input
                    type="text"
                    placeholder="Search for courses..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-field pl-10"
                  />
                </form>
                {navLinks.map(link => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-2.5 rounded-xl text-dark-700 dark:text-dark-200 hover:bg-dark-100 dark:hover:bg-dark-800 font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
                {isAuthenticated ? (
                  <>
                    <Link to={getDashboardPath()} onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 rounded-xl text-dark-700 dark:text-dark-200 hover:bg-dark-100 dark:hover:bg-dark-800 font-medium">
                      Dashboard
                    </Link>
                    <Link to="/profile" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 rounded-xl text-dark-700 dark:text-dark-200 hover:bg-dark-100 dark:hover:bg-dark-800 font-medium">
                      Profile
                    </Link>
                    <button onClick={() => { logout(); setMobileOpen(false); navigate('/') }} className="block w-full text-left px-4 py-2.5 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 font-medium">
                      Sign Out
                    </button>
                  </>
                ) : (
                  <div className="flex gap-2 pt-2">
                    <Link to="/login" onClick={() => setMobileOpen(false)} className="flex-1 btn-outline !text-sm text-center">Log In</Link>
                    <Link to="/register" onClick={() => setMobileOpen(false)} className="flex-1 btn-primary !text-sm text-center">Sign Up</Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
      {/* Spacer for fixed navbar — not on landing hero */}
      {!isLanding && <div className="h-16 lg:h-18" />}
    </>
  )
}
