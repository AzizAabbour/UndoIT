import { FiStar } from 'react-icons/fi'

export default function StarRating({ rating, size = 'sm', showValue = true, totalRatings }) {
  const sizes = { xs: 'w-3 h-3', sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-6 h-6' }
  const textSizes = { xs: 'text-xs', sm: 'text-sm', md: 'text-base', lg: 'text-lg' }
  const iconSize = sizes[size] || sizes.sm
  const textSize = textSizes[size] || textSizes.sm

  return (
    <div className="flex items-center gap-1">
      {showValue && (
        <span className={`font-bold text-amber-500 ${textSize}`}>{rating?.toFixed(1)}</span>
      )}
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map(star => {
          const fill = rating >= star ? 'text-amber-400 fill-amber-400' : rating >= star - 0.5 ? 'text-amber-400 fill-amber-400 opacity-50' : 'text-dark-300 dark:text-dark-600'
          return <FiStar key={star} className={`${iconSize} ${fill}`} />
        })}
      </div>
      {totalRatings && (
        <span className={`text-dark-500 ${textSize}`}>({totalRatings.toLocaleString()})</span>
      )}
    </div>
  )
}
