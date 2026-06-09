import { useState } from 'react'
import { Link, useLocation, Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiGrid, FiBookOpen, FiUsers, FiBarChart2, FiSettings, FiAward,
  FiMessageSquare, FiHeart, FiDollarSign, FiPlusCircle, FiFileText,
  FiChevronLeft, FiChevronRight, FiUser, FiShield, FiTag, FiStar,
  FiCreditCard, FiActivity, FiMenu
} from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import { getInitials, getAvatarColor } from '../../utils/helpers'

const sidebarConfigs = {
  student: [
    { label: 'Overview', icon: FiGrid, path: '/dashboard' },
    { label: 'My Courses', icon: FiBookOpen, path: '/dashboard/courses' },
    { label: 'Wishlist', icon: FiHeart, path: '/wishlist' },
    { label: 'Certificates', icon: FiAward, path: '/certificates' },
    { label: 'Messages', icon: FiMessageSquare, path: '/chat' },
    { label: 'Profile', icon: FiUser, path: '/profile' },
    { label: 'Settings', icon: FiSettings, path: '/profile' },
  ],
  instructor: [
    { label: 'Overview', icon: FiGrid, path: '/instructor' },
    { label: 'My Courses', icon: FiBookOpen, path: '/instructor/courses' },
    { label: 'Create Course', icon: FiPlusCircle, path: '/instructor/create' },
    { label: 'Students', icon: FiUsers, path: '/instructor/students' },
    { label: 'Revenue', icon: FiDollarSign, path: '/instructor/revenue' },
    { label: 'Analytics', icon: FiBarChart2, path: '/instructor/analytics' },
    { label: 'Reviews', icon: FiStar, path: '/instructor/reviews' },
    { label: 'Messages', icon: FiMessageSquare, path: '/chat' },
    { label: 'Settings', icon: FiSettings, path: '/profile' },
  ],
  admin: [
    { label: 'Overview', icon: FiGrid, path: '/admin' },
    { label: 'Users', icon: FiUsers, path: '/admin/users' },
    { label: 'Courses', icon: FiBookOpen, path: '/admin/courses' },
    { label: 'Categories', icon: FiTag, path: '/admin/categories' },
    { label: 'Instructors', icon: FiShield, path: '/admin/instructors' },
    { label: 'Reviews', icon: FiStar, path: '/admin/reviews' },
    { label: 'Payments', icon: FiCreditCard, path: '/admin/payments' },
    { label: 'Analytics', icon: FiBarChart2, path: '/admin/analytics' },
    { label: 'Activity', icon: FiActivity, path: '/admin/activity' },
    { label: 'Settings', icon: FiSettings, path: '/admin/settings' },
  ],
}

export default function DashboardLayout() {
  const { user } = useAuth()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const role = user?.role || 'student'
  const links = sidebarConfigs[role] || sidebarConfigs.student

  const roleLabels = { student: 'Student', instructor: 'Instructor', admin: 'Administrator' }

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-16 lg:top-[4rem] h-[calc(100vh-4rem)] z-40
        bg-white dark:bg-dark-900 border-r border-dark-100 dark:border-dark-800
        transition-all duration-300 flex flex-col
        ${collapsed ? 'w-20' : 'w-64'}
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* User Info */}
        <div className={`p-4 border-b border-dark-100 dark:border-dark-800 ${collapsed ? 'items-center' : ''}`}>
          <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${getAvatarColor(user?.name)} flex items-center justify-center shrink-0`}>
              <span className="text-white text-sm font-bold">{getInitials(user?.name)}</span>
            </div>
            {!collapsed && (
              <div className="overflow-hidden">
                <p className="font-semibold text-sm text-dark-900 dark:text-white truncate">{user?.name}</p>
                <p className="text-xs text-dark-500">{roleLabels[role]}</p>
              </div>
            )}
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {links.map(link => {
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.path + link.label}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                  ${collapsed ? 'justify-center' : ''}
                  ${isActive
                    ? 'bg-pink-500/10 text-pink-600 dark:text-pink-400'
                    : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800 hover:text-dark-900 dark:hover:text-white'
                  }
                `}
                title={collapsed ? link.label : undefined}
              >
                <link.icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-pink-500' : ''}`} />
                {!collapsed && <span>{link.label}</span>}
                {isActive && !collapsed && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-pink-500"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Collapse Toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex items-center justify-center p-3 border-t border-dark-100 dark:border-dark-800 text-dark-400 hover:text-dark-600 dark:hover:text-dark-200 transition-colors"
        >
          {collapsed ? <FiChevronRight className="w-5 h-5" /> : <FiChevronLeft className="w-5 h-5" />}
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Mobile header */}
        <div className="lg:hidden flex items-center gap-3 p-4 border-b border-dark-100 dark:border-dark-800">
          <button onClick={() => setMobileOpen(true)} className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800">
            <FiMenu className="w-5 h-5 text-dark-600 dark:text-dark-300" />
          </button>
          <h2 className="font-display font-semibold text-dark-900 dark:text-white">{roleLabels[role]} Dashboard</h2>
        </div>

        <div className="p-4 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
