import { createContext, useContext, useState, useCallback } from 'react'

const NotificationContext = createContext()

const initialNotifications = [
  { id: '1', type: 'course', title: 'New lesson available', message: 'React Hooks Deep Dive has a new lesson: "Custom Hooks Masterclass"', read: false, time: '2 min ago', icon: '📚' },
  { id: '2', type: 'achievement', title: 'Badge earned!', message: 'You earned the "Fast Learner" badge for completing 3 courses this month.', read: false, time: '1 hour ago', icon: '🏆' },
  { id: '3', type: 'message', title: 'New message from Alex Chen', message: 'Great question! Here\'s the solution to the exercise...', read: false, time: '3 hours ago', icon: '💬' },
  { id: '4', type: 'quiz', title: 'Quiz results ready', message: 'You scored 92% on the JavaScript Fundamentals quiz!', read: true, time: '1 day ago', icon: '✅' },
  { id: '5', type: 'course', title: 'Course updated', message: 'Python for Data Science has been updated with 5 new lectures.', read: true, time: '2 days ago', icon: '🔄' },
  { id: '6', type: 'achievement', title: 'Streak milestone!', message: 'You\'ve maintained a 7-day learning streak! Keep going!', read: true, time: '3 days ago', icon: '🔥' },
]

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(initialNotifications)

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = useCallback((id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }, [])

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }, [])

  const addNotification = useCallback((notification) => {
    setNotifications(prev => [
      { ...notification, id: Date.now().toString(), read: false, time: 'Just now' },
      ...prev,
    ])
  }, [])

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }, [])

  return (
    <NotificationContext.Provider value={{
      notifications, unreadCount, markAsRead, markAllAsRead, addNotification, removeNotification,
    }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotifications = () => {
  const context = useContext(NotificationContext)
  if (!context) throw new Error('useNotifications must be used within NotificationProvider')
  return context
}
