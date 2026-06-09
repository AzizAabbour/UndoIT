/** Format a price value with currency symbol */
export function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
}

/** Format a large number with K/M suffix */
export function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
  if (num >= 1000) return (num / 1000).toFixed(num >= 10000 ? 0 : 1) + 'K'
  return num.toString()
}

/** Calculate discount percentage */
export function calcDiscount(original, current) {
  return Math.round(((original - current) / original) * 100)
}

/** Generate star rating array */
export function getStarArray(rating) {
  const stars = []
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5 ? 1 : 0
  const empty = 5 - full - half
  for (let i = 0; i < full; i++) stars.push('full')
  if (half) stars.push('half')
  for (let i = 0; i < empty; i++) stars.push('empty')
  return stars
}

/** Truncate text with ellipsis */
export function truncate(text, maxLength = 100) {
  if (!text || text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

/** Get initials from a name */
export function getInitials(name) {
  if (!name) return '?'
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

/** Generate a gradient style from a string seed */
export function getAvatarColor(name) {
  const colors = [
    'from-pink-500 to-rose-500',
    'from-purple-500 to-violet-500',
    'from-blue-500 to-cyan-500',
    'from-emerald-500 to-teal-500',
    'from-amber-500 to-orange-500',
    'from-red-500 to-pink-500',
    'from-indigo-500 to-purple-500',
  ]
  let hash = 0
  for (let i = 0; i < (name || '').length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}

/** Simple debounce */
export function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/** Class name merger */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
