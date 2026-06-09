import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiSearch, FiSliders, FiGrid, FiList, FiX, FiCheck } from 'react-icons/fi'
import CourseCard from '../components/course/CourseCard'
import { courses, categories } from '../data/courses'
import { useDebounce } from '../hooks/useUtils'

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams()
  
  // Search query state
  const initialSearch = searchParams.get('search') || ''
  const [searchInput, setSearchInput] = useState(initialSearch)
  const debouncedSearch = useDebounce(searchInput, 300)

  // Filters state
  const selectedCategory = searchParams.get('category') || 'all'
  const selectedLevel = searchParams.get('level') || 'all'
  const selectedPrice = searchParams.get('price') || 'all'
  
  const [viewMode, setViewMode] = useState('grid') // 'grid' | 'list'
  const [sortBy, setSortBy] = useState('popular') // 'popular' | 'rating' | 'newest' | 'price-low' | 'price-high'
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  // Memoized filtered courses
  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      // 1. Search Query
      if (debouncedSearch) {
        const query = debouncedSearch.toLowerCase()
        const matchesTitle = course.title.toLowerCase().includes(query)
        const matchesSub = course.subtitle?.toLowerCase().includes(query)
        const matchesInst = course.instructor.name.toLowerCase().includes(query)
        if (!matchesTitle && !matchesSub && !matchesInst) return false
      }

      // 2. Category Filter
      if (selectedCategory !== 'all') {
        const catObj = categories.find(c => c.slug === selectedCategory)
        if (!catObj || course.category !== catObj.name) return false
      }

      // 3. Level Filter
      if (selectedLevel !== 'all' && course.level.toLowerCase() !== selectedLevel.toLowerCase()) {
        return false
      }

      // 4. Price Filter
      if (selectedPrice !== 'all') {
        if (selectedPrice === 'free' && course.price > 0) return false
        if (selectedPrice === 'paid' && course.price === 0) return false
      }

      return true
    }).sort((a, b) => {
      if (sortBy === 'popular') return b.totalStudents - a.totalStudents
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'newest') return new Date(b.lastUpdated) - new Date(a.lastUpdated)
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'price-high') return b.price - a.price
      return 0
    })
  }, [debouncedSearch, selectedCategory, selectedLevel, selectedPrice, sortBy])

  // Helpers to update filter search parameters
  const updateFilter = (key, value) => {
    const newParams = new URLSearchParams(searchParams)
    if (value === 'all') {
      newParams.delete(key)
    } else {
      newParams.set(key, value)
    }
    setSearchParams(newParams)
  }

  const clearFilters = () => {
    setSearchParams({})
    setSearchInput('')
  }

  return (
    <div className="container-custom py-8">
      {/* Top Banner / Breadcrumb */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-dark-900 dark:text-white">Explore Courses</h1>
        <p className="text-sm text-dark-500 mt-1">Discover skills that will take your personal and professional growth to new heights</p>
      </div>

      {/* Main Grid: Filters Sidebar + Content Grid */}
      <div className="lg:grid lg:grid-cols-4 gap-8">
        
        {/* ================= FILTER SIDEBAR (Desktop) ================= */}
        <aside className="hidden lg:block space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-dark-100 dark:border-dark-800">
            <h3 className="font-semibold text-dark-900 dark:text-white flex items-center gap-2">
              <FiSliders className="text-pink-500" /> Filters
            </h3>
            {(selectedCategory !== 'all' || selectedLevel !== 'all' || selectedPrice !== 'all' || searchInput) && (
              <button onClick={clearFilters} className="text-xs text-pink-500 hover:underline">Clear all</button>
            )}
          </div>

          {/* Category Filter */}
          <div>
            <h4 className="font-semibold text-sm text-dark-800 dark:text-dark-200 mb-3">Categories</h4>
            <div className="space-y-2">
              <button
                onClick={() => updateFilter('category', 'all')}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex justify-between items-center ${
                  selectedCategory === 'all'
                    ? 'bg-pink-500/10 text-pink-600 dark:text-pink-400 font-semibold'
                    : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
                }`}
              >
                <span>All Categories</span>
                {selectedCategory === 'all' && <FiCheck className="w-4 h-4" />}
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => updateFilter('category', cat.slug)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex justify-between items-center ${
                    selectedCategory === cat.slug
                      ? 'bg-pink-500/10 text-pink-600 dark:text-pink-400 font-semibold'
                      : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
                  }`}
                >
                  <span>{cat.name}</span>
                  {selectedCategory === cat.slug && <FiCheck className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>

          {/* Level Filter */}
          <div className="border-t border-dark-100 dark:border-dark-800 pt-5">
            <h4 className="font-semibold text-sm text-dark-800 dark:text-dark-200 mb-3">Skill Level</h4>
            <div className="space-y-1">
              {['all', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'].map(level => (
                <button
                  key={level}
                  onClick={() => updateFilter('level', level === 'all' ? 'all' : level)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex justify-between items-center ${
                    (selectedLevel === 'all' && level === 'all') || selectedLevel.toLowerCase() === level.toLowerCase()
                      ? 'bg-pink-500/10 text-pink-600 dark:text-pink-400 font-semibold'
                      : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
                  }`}
                >
                  <span>{level === 'all' ? 'Any Level' : level}</span>
                  {((selectedLevel === 'all' && level === 'all') || selectedLevel.toLowerCase() === level.toLowerCase()) && <FiCheck className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div className="border-t border-dark-100 dark:border-dark-800 pt-5">
            <h4 className="font-semibold text-sm text-dark-800 dark:text-dark-200 mb-3">Price</h4>
            <div className="space-y-1">
              {['all', 'free', 'paid'].map(priceOpt => (
                <button
                  key={priceOpt}
                  onClick={() => updateFilter('price', priceOpt)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex justify-between items-center ${
                    selectedPrice === priceOpt
                      ? 'bg-pink-500/10 text-pink-600 dark:text-pink-400 font-semibold'
                      : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
                  }`}
                >
                  <span className="capitalize">{priceOpt === 'all' ? 'Any Price' : priceOpt}</span>
                  {selectedPrice === priceOpt && <FiCheck className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* ================= MAIN CONTENT AREA ================= */}
        <div className="col-span-3 space-y-6">
          
          {/* Controls Bar: Search, View Mode, Sorting */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 card bg-white/70 dark:bg-dark-900/70 backdrop-blur-sm">
            {/* Search Input */}
            <div className="relative w-full sm:max-w-xs">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value)
                  updateFilter('search', e.target.value)
                }}
                className="input-field pl-10 !py-2 text-sm"
              />
              {searchInput && (
                <button onClick={() => { setSearchInput(''); updateFilter('search', 'all') }} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600">
                  <FiX className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort & Layout options */}
            <div className="flex items-center justify-between w-full sm:w-auto gap-4">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-lg border border-dark-200 dark:border-dark-800 text-sm text-dark-700 dark:text-dark-200"
              >
                <FiSliders /> Filters
              </button>

              <div className="flex items-center gap-3">
                {/* Sort dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 rounded-lg py-2 px-3 text-sm text-dark-700 dark:text-dark-200 focus:outline-none focus:ring-1 focus:ring-pink-500"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>

                {/* Grid/List View Toggles */}
                <div className="hidden sm:flex items-center border border-dark-200 dark:border-dark-800 rounded-lg p-1 bg-dark-50 dark:bg-dark-800">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-white dark:bg-dark-900 text-pink-500 shadow-sm' : 'text-dark-400 hover:text-dark-700'}`}
                  >
                    <FiGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-white dark:bg-dark-900 text-pink-500 shadow-sm' : 'text-dark-400 hover:text-dark-700'}`}
                  >
                    <FiList className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Results Info */}
          <div className="flex justify-between items-center">
            <span className="text-sm text-dark-500">{filteredCourses.length} results found</span>
          </div>

          {/* Course list / grid display */}
          {filteredCourses.length > 0 ? (
            <div className={viewMode === 'grid' ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
              {filteredCourses.map((course, idx) => (
                <div key={course.id} className={viewMode === 'list' ? 'flex flex-col md:flex-row card overflow-hidden group hover:shadow-card-hover hover:-translate-y-1 transition-all' : ''}>
                  {viewMode === 'grid' ? (
                    <CourseCard course={course} index={idx} />
                  ) : (
                    // List View Item
                    <>
                      <div className="w-full md:w-64 bg-pink-100 aspect-video shrink-0 relative flex items-center justify-center">
                        <span className="text-4xl text-pink-500 font-bold">{course.title.charAt(0)}</span>
                        {course.bestseller && (
                          <div className="absolute top-2 left-2">
                            <span className="badge bg-amber-400 text-dark-900 font-bold text-[10px]">⭐ Bestseller</span>
                          </div>
                        )}
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-4">
                            <h3 className="font-semibold text-lg text-dark-900 dark:text-white group-hover:text-pink-500 transition-colors line-clamp-1">{course.title}</h3>
                            <span className="font-bold text-lg text-dark-900 dark:text-white shrink-0">{course.price ? `$${course.price}` : 'Free'}</span>
                          </div>
                          <p className="text-sm text-dark-500 dark:text-dark-400 line-clamp-2 mt-1">{course.subtitle}</p>
                          <p className="text-xs text-dark-400 mt-2">By {course.instructor.name}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-dark-500 border-t border-dark-100 dark:border-dark-800 pt-3">
                          <span className="badge-pink">{course.level}</span>
                          <span>{course.duration}</span>
                          <span>{course.totalLessons} lessons</span>
                          <span className="text-amber-500 font-semibold">★ {course.rating}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 card bg-white dark:bg-dark-900 flex flex-col items-center justify-center">
              <span className="text-5xl mb-4">🔍</span>
              <h3 className="text-lg font-bold text-dark-900 dark:text-white">No courses found</h3>
              <p className="text-sm text-dark-500 mt-1 max-w-sm">We couldn't find any courses matching your filters. Try checking your spelling or clearing filters.</p>
              <button onClick={clearFilters} className="btn-primary mt-6 !py-2 !px-4 text-sm">Clear All Filters</button>
            </div>
          )}
        </div>
      </div>

      {/* ================= MOBILE FILTERS DRAWER ================= */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowMobileFilters(false)} />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="relative w-80 max-w-full bg-white dark:bg-dark-900 h-full p-6 overflow-y-auto z-10 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-dark-100 dark:border-dark-800">
                <h3 className="font-semibold text-lg text-dark-900 dark:text-white">Filters</h3>
                <button onClick={() => setShowMobileFilters(false)} className="p-1 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-850">
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              {/* Category Filter */}
              <div className="py-4">
                <h4 className="font-semibold text-sm text-dark-800 dark:text-dark-200 mb-3">Categories</h4>
                <div className="space-y-2">
                  <select
                    value={selectedCategory}
                    onChange={(e) => updateFilter('category', e.target.value)}
                    className="w-full bg-dark-50 dark:bg-dark-800 border border-dark-200 dark:border-dark-700 rounded-lg p-2 text-sm text-dark-700 dark:text-dark-200"
                  >
                    <option value="all">All Categories</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.slug}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Level Filter */}
              <div className="py-4 border-t border-dark-100 dark:border-dark-800">
                <h4 className="font-semibold text-sm text-dark-800 dark:text-dark-200 mb-3">Skill Level</h4>
                <select
                  value={selectedLevel}
                  onChange={(e) => updateFilter('level', e.target.value)}
                  className="w-full bg-dark-50 dark:bg-dark-800 border border-dark-200 dark:border-dark-700 rounded-lg p-2 text-sm text-dark-700 dark:text-dark-200"
                >
                  <option value="all">Any Level</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="all levels">All Levels</option>
                </select>
              </div>

              {/* Price Filter */}
              <div className="py-4 border-t border-dark-100 dark:border-dark-800">
                <h4 className="font-semibold text-sm text-dark-800 dark:text-dark-200 mb-3">Price</h4>
                <select
                  value={selectedPrice}
                  onChange={(e) => updateFilter('price', e.target.value)}
                  className="w-full bg-dark-50 dark:bg-dark-800 border border-dark-200 dark:border-dark-700 rounded-lg p-2 text-sm text-dark-700 dark:text-dark-200"
                >
                  <option value="all">Any Price</option>
                  <option value="free">Free</option>
                  <option value="paid">Paid</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-dark-100 dark:border-dark-800 flex gap-3">
              <button onClick={clearFilters} className="flex-1 py-2 rounded-lg border border-dark-200 dark:border-dark-800 text-sm font-semibold hover:bg-dark-50 text-dark-700 dark:text-dark-300">
                Clear All
              </button>
              <button onClick={() => setShowMobileFilters(false)} className="flex-1 btn-primary !py-2 text-sm">
                Apply Filters
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
