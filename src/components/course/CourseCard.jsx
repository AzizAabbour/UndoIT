import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiClock, FiUsers, FiBookOpen, FiHeart } from 'react-icons/fi'
import StarRating from '../ui/StarRating'
import { formatPrice, getInitials, getAvatarColor, calcDiscount } from '../../utils/helpers'

export default function CourseCard({ course, index = 0, variant = 'default' }) {
  const {
    id, title, instructor, category, level, price, originalPrice,
    rating, totalRatings, totalStudents, duration, totalLessons, bestseller, thumbnail
  } = course

  // Generate a gradient background for the thumbnail placeholder
  const gradients = [
    'from-pink-500/80 to-purple-600/80',
    'from-blue-500/80 to-cyan-500/80',
    'from-emerald-500/80 to-teal-500/80',
    'from-amber-500/80 to-orange-500/80',
    'from-violet-500/80 to-indigo-500/80',
    'from-rose-500/80 to-pink-500/80',
  ]
  const gradient = gradients[parseInt(id) % gradients.length]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group"
    >
      <Link to={`/course/${id}`} className="block card-hover overflow-hidden h-full flex flex-col">
        {/* Thumbnail */}
        <div className={`relative aspect-video bg-gradient-to-br ${gradient} overflow-hidden`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white/20 text-6xl font-display font-bold">
              {title.charAt(0)}
            </div>
          </div>
          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="badge bg-white/90 dark:bg-dark-800/90 text-dark-700 dark:text-dark-200 backdrop-blur-sm">
              {category}
            </span>
          </div>
          {/* Bestseller Badge */}
          {bestseller && (
            <div className="absolute top-3 right-3">
              <span className="badge bg-amber-400 text-dark-900 font-bold">⭐ Bestseller</span>
            </div>
          )}
          {/* Level */}
          <div className="absolute bottom-3 left-3">
            <span className="badge bg-black/50 text-white backdrop-blur-sm">{level}</span>
          </div>
          {/* Wishlist button */}
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation() }}
            className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-dark-800/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-pink-500 hover:text-white text-dark-600"
          >
            <FiHeart className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-semibold text-dark-900 dark:text-white line-clamp-2 mb-2 group-hover:text-pink-500 transition-colors">
            {title}
          </h3>

          {/* Instructor */}
          <div className="flex items-center gap-2 mb-3">
            <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${getAvatarColor(instructor?.name)} flex items-center justify-center`}>
              <span className="text-white text-[10px] font-bold">{getInitials(instructor?.name)}</span>
            </div>
            <span className="text-sm text-dark-500 dark:text-dark-400">{instructor?.name}</span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-3 text-xs text-dark-500 dark:text-dark-400 mb-3">
            <span className="flex items-center gap-1"><FiClock className="w-3.5 h-3.5" />{duration}</span>
            <span className="flex items-center gap-1"><FiBookOpen className="w-3.5 h-3.5" />{totalLessons} lessons</span>
          </div>

          {/* Rating */}
          <div className="mb-3">
            <StarRating rating={rating} totalRatings={totalRatings} size="xs" />
          </div>

          {/* Price */}
          <div className="mt-auto flex items-center gap-2">
            <span className="text-lg font-bold text-dark-900 dark:text-white">{formatPrice(price)}</span>
            {originalPrice > price && (
              <>
                <span className="text-sm text-dark-400 line-through">{formatPrice(originalPrice)}</span>
                <span className="badge-pink !text-[10px]">{calcDiscount(originalPrice, price)}% OFF</span>
              </>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
