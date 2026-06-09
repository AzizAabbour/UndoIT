import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiCheck, FiPlay, FiClock, FiBookOpen, FiAward, FiGlobe, FiInfo, FiHeart, FiLock, FiStar, FiChevronRight, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { courses } from '../data/courses'
import StarRating from '../components/ui/StarRating'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { formatPrice, getAvatarColor, getInitials } from '../utils/helpers'

export default function CourseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { addToCart, isInCart } = useCart()

  const course = courses.find(c => c.id === id)
  const [activeTab, setActiveTab] = useState('overview')
  const [openSection, setOpenSection] = useState(0)

  if (!course) {
    return (
      <div className="container-custom py-20 text-center">
        <h2 className="text-2xl font-bold">Course Not Found</h2>
        <Link to="/courses" className="btn-primary mt-4">Browse Courses</Link>
      </div>
    )
  }

  const {
    title, subtitle, description, instructor, category, level, price, originalPrice,
    rating, totalRatings, totalStudents, language, lastUpdated, duration, totalLessons,
    whatYouLearn, requirements, sections, reviews
  } = course

  // Check if student is enrolled (from authContext list)
  const isEnrolled = user?.enrolledCourses?.includes(id)

  const handleEnrollOrCart = () => {
    if (!user) {
      navigate('/login')
      return
    }
    if (isEnrolled) {
      navigate(`/course-player/${id}`)
    } else if (isInCart(id)) {
      navigate('/cart')
    } else {
      addToCart(course)
    }
  }

  const handleBuyNow = () => {
    if (!user) {
      navigate('/login')
      return
    }
    addToCart(course)
    navigate('/cart')
  }

  return (
    <div className="relative">
      
      {/* ================= COURSE HERO BANNER ================= */}
      <section className="bg-dark-950 text-white py-12 lg:py-16 relative overflow-hidden">
        {/* background gradients */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="container-custom lg:grid lg:grid-cols-3 gap-12 relative z-10">
          <div className="lg:col-span-2 space-y-4">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-xs text-dark-400 font-semibold tracking-wider uppercase">
              <Link to="/courses" className="hover:text-pink-400">Courses</Link>
              <FiChevronRight />
              <Link to={`/courses?category=${category.toLowerCase().replace(' ', '-')}`} className="hover:text-pink-400">{category}</Link>
            </div>

            <h1 className="text-3xl sm:text-4xl font-display font-bold leading-tight">{title}</h1>
            <p className="text-dark-300 text-base sm:text-lg max-w-3xl">{subtitle}</p>

            {/* Badges and Ratings */}
            <div className="flex flex-wrap items-center gap-4 text-sm pt-2">
              <span className="badge bg-pink-500 text-white font-bold">Bestseller</span>
              <StarRating rating={rating} totalRatings={totalRatings} size="sm" />
              <span className="text-dark-400">{totalStudents.toLocaleString()} students enrolled</span>
            </div>

            {/* Instructor and Language */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-dark-300 pt-2">
              <span>Created by <Link to={`/courses?instructor=${instructor.id}`} className="text-pink-400 hover:underline font-semibold">{instructor.name}</Link></span>
              <span className="flex items-center gap-1.5"><FiInfo /> Last updated {new Date(lastUpdated).toLocaleDateString()}</span>
              <span className="flex items-center gap-1.5"><FiGlobe /> {language}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT + FLOATING SIDEBAR ================= */}
      <div className="container-custom py-12 lg:grid lg:grid-cols-3 gap-12 relative">
        
        {/* Left Side: Tabs Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Tabs Nav */}
          <div className="flex border-b border-dark-100 dark:border-dark-800">
            {['overview', 'curriculum', 'instructor', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 px-6 font-semibold text-sm capitalize relative border-b-2 transition-all ${
                  activeTab === tab
                    ? 'border-pink-500 text-pink-500'
                    : 'border-transparent text-dark-500 hover:text-dark-800 dark:hover:text-dark-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content Rendering */}
          <div className="space-y-6">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                
                {/* What You Learn Card */}
                <div className="card p-6 bg-dark-50/50 dark:bg-dark-900/50">
                  <h3 className="text-lg font-bold text-dark-900 dark:text-white mb-4">What you'll learn</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {whatYouLearn.map((item, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start text-sm text-dark-600 dark:text-dark-300">
                        <FiCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Course Description */}
                <div>
                  <h3 className="text-lg font-bold text-dark-900 dark:text-white mb-3">Description</h3>
                  <p className="text-sm text-dark-600 dark:text-dark-300 leading-relaxed whitespace-pre-line">{description}</p>
                </div>

                {/* Requirements */}
                <div>
                  <h3 className="text-lg font-bold text-dark-900 dark:text-white mb-3">Requirements</h3>
                  <ul className="space-y-2 list-disc list-inside text-sm text-dark-600 dark:text-dark-300">
                    {requirements.map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {/* CURRICULUM TAB */}
            {activeTab === 'curriculum' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="flex justify-between items-center text-sm text-dark-500 mb-2">
                  <span>{totalSections} sections • {totalLessons} lectures • {duration} total length</span>
                </div>

                {/* Accordions */}
                <div className="space-y-3">
                  {sections.map((section, sIdx) => {
                    const isOpen = openSection === sIdx
                    return (
                      <div key={section.id} className="card overflow-hidden">
                        <button
                          onClick={() => setOpenSection(isOpen ? null : sIdx)}
                          className="w-full flex items-center justify-between p-4 bg-dark-50/50 dark:bg-dark-900/50 text-left font-semibold text-sm text-dark-900 dark:text-white"
                        >
                          <div className="flex items-center gap-3">
                            {isOpen ? <FiChevronUp /> : <FiChevronDown />}
                            <span>{section.title}</span>
                          </div>
                          <span className="text-xs text-dark-400 font-normal">{section.duration}</span>
                        </button>
                        
                        {isOpen && (
                          <div className="divide-y divide-dark-100 dark:divide-dark-800">
                            {section.lessons.map(lesson => (
                              <div key={lesson.id} className="flex items-center justify-between p-4 text-sm hover:bg-dark-50/30 dark:hover:bg-dark-800/30">
                                <div className="flex items-center gap-3">
                                  <FiPlay className="text-pink-500 w-4 h-4 shrink-0" />
                                  <span className="text-dark-700 dark:text-dark-300">{lesson.title}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                  {lesson.preview && !isEnrolled && (
                                    <span className="text-xs text-pink-500 font-bold hover:underline cursor-pointer">Preview</span>
                                  )}
                                  <span className="text-xs text-dark-400">{lesson.duration}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* INSTRUCTOR TAB */}
            {activeTab === 'instructor' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${getAvatarColor(instructor.name)} flex items-center justify-center`}>
                    <span className="text-white text-2xl font-bold">{getInitials(instructor.name)}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-dark-900 dark:text-white">{instructor.name}</h3>
                    <p className="text-sm text-pink-500 font-medium">{instructor.title}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="card p-3 bg-dark-50/50 dark:bg-dark-900/50">
                    <p className="text-lg font-bold text-dark-900 dark:text-white">★ {instructor.rating}</p>
                    <p className="text-[10px] text-dark-500 uppercase tracking-wider mt-0.5">Rating</p>
                  </div>
                  <div className="card p-3 bg-dark-50/50 dark:bg-dark-900/50">
                    <p className="text-lg font-bold text-dark-900 dark:text-white">{instructor.totalStudents.toLocaleString()}</p>
                    <p className="text-[10px] text-dark-500 uppercase tracking-wider mt-0.5">Students</p>
                  </div>
                  <div className="card p-3 bg-dark-50/50 dark:bg-dark-900/50">
                    <p className="text-lg font-bold text-dark-900 dark:text-white">{instructor.totalCourses}</p>
                    <p className="text-[10px] text-dark-500 uppercase tracking-wider mt-0.5">Courses</p>
                  </div>
                </div>

                <p className="text-sm text-dark-600 dark:text-dark-300 leading-relaxed">{instructor.bio}</p>
              </motion.div>
            )}

            {/* REVIEWS TAB */}
            {activeTab === 'reviews' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-4xl font-extrabold text-amber-500">{rating}</p>
                    <p className="text-xs text-dark-400 mt-1">out of 5 stars</p>
                  </div>
                  <div className="flex-1">
                    {/* Visual rating breakdown */}
                    {[5, 4, 3, 2, 1].map((stars, idx) => {
                      const countMap = { 5: 70, 4: 20, 3: 7, 2: 2, 1: 1 }
                      const percentage = countMap[stars]
                      return (
                        <div key={idx} className="flex items-center gap-3 text-xs text-dark-500 mb-1">
                          <span className="w-12 text-right">{stars} star</span>
                          <div className="flex-1 h-2 bg-dark-100 dark:bg-dark-800 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-400 rounded-full" style={{ width: `${percentage}%` }} />
                          </div>
                          <span className="w-8">{percentage}%</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Reviews List */}
                <div className="divide-y divide-dark-100 dark:divide-dark-800">
                  {reviews.map(review => (
                    <div key={review.id} className="py-4 space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-semibold text-dark-900 dark:text-white">{review.user}</span>
                        <span className="text-xs text-dark-400">{new Date(review.date).toLocaleDateString()}</span>
                      </div>
                      <StarRating rating={review.rating} size="xs" showValue={false} />
                      <p className="text-sm text-dark-600 dark:text-dark-300">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Right Side: Sticky Purchase Card */}
        <div className="mt-8 lg:mt-0 lg:absolute lg:top-[-100px] lg:right-8 lg:w-80 z-20">
          <div className="card shadow-glass-lg p-5 sticky top-24 bg-white/95 dark:bg-dark-900/95 backdrop-blur-md space-y-6 border-pink-500/10">
            {/* Thumbnail Placeholder */}
            <div className="aspect-video bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl relative flex items-center justify-center group overflow-hidden">
              <FiPlay className="w-12 h-12 text-white/95 bg-white/20 p-3 rounded-full backdrop-blur-sm group-hover:scale-110 transition-transform cursor-pointer" />
            </div>

            {/* Price */}
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-dark-900 dark:text-white">{formatPrice(price)}</span>
                {originalPrice > price && (
                  <span className="text-base text-dark-400 line-through">{formatPrice(originalPrice)}</span>
                )}
              </div>
              {originalPrice > price && (
                <p className="text-xs text-pink-500 font-semibold">Limited discount! Lifetime access included</p>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="space-y-2">
              <button onClick={handleEnrollOrCart} className="w-full btn-primary justify-center !py-3">
                {isEnrolled ? 'Go to Course' : isInCart(id) ? 'View in Cart' : 'Add to Cart'}
              </button>
              
              {!isEnrolled && (
                <button onClick={handleBuyNow} className="w-full btn-secondary justify-center !py-3 text-sm">
                  Buy Now
                </button>
              )}
            </div>

            {/* Course Features */}
            <div className="space-y-3 pt-4 border-t border-dark-100 dark:border-dark-800 text-sm text-dark-600 dark:text-dark-300">
              <p className="font-semibold text-dark-800 dark:text-dark-200">This course includes:</p>
              <div className="flex items-center gap-3"><FiClock className="text-pink-500" /> <span>{duration} on-demand video</span></div>
              <div className="flex items-center gap-3"><FiBookOpen className="text-pink-500" /> <span>{totalLessons} lessons & resources</span></div>
              <div className="flex items-center gap-3"><FiAward className="text-pink-500" /> <span>Certificate of completion</span></div>
              <div className="flex items-center gap-3"><FiGlobe className="text-pink-500" /> <span>Full lifetime access</span></div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
