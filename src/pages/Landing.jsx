import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiPlay, FiArrowRight, FiCheck, FiChevronDown, FiChevronUp,
  FiUsers, FiBookOpen, FiAward, FiGlobe, FiStar, FiTrendingUp,
  FiZap, FiTarget, FiLayers, FiMail
} from 'react-icons/fi'
import CourseCard from '../components/course/CourseCard'
import StarRating from '../components/ui/StarRating'
import { courses, categories, testimonials, instructors, stats } from '../data/courses'
import { useCounter, useInView } from '../hooks/useUtils'
import { formatNumber, getInitials, getAvatarColor } from '../utils/helpers'

/* ============ Animated Section Wrapper ============ */
function FadeInSection({ children, className = '', delay = 0 }) {
  const { ref, isInView } = useInView({ threshold: 0.1 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ============ Stat Counter ============ */
function StatCounter({ end, label, suffix = '', icon: Icon }) {
  const { count, ref } = useCounter(end, 2000)
  return (
    <div ref={ref} className="text-center">
      <div className="w-14 h-14 rounded-2xl bg-pink-500/10 flex items-center justify-center mx-auto mb-3">
        <Icon className="w-7 h-7 text-pink-500" />
      </div>
      <div className="text-3xl lg:text-4xl font-display font-bold text-dark-900 dark:text-white">
        {formatNumber(count)}{suffix}
      </div>
      <div className="text-sm text-dark-500 dark:text-dark-400 mt-1">{label}</div>
    </div>
  )
}

/* ============ LANDING PAGE ============ */
export default function Landing() {
  const featuredCourses = courses.filter(c => c.featured).slice(0, 4)
  const [activeCategory, setActiveCategory] = useState('all')
  const [openFaq, setOpenFaq] = useState(null)
  const [email, setEmail] = useState('')

  const faqs = [
    { q: 'How does EduPink work?', a: 'EduPink is an online learning platform where you can browse hundreds of courses, enroll in the ones you like, watch video lessons at your own pace, complete quizzes, and earn certificates upon completion.' },
    { q: 'Are the certificates recognized?', a: 'Yes! Our certificates are industry-recognized and can be shared on LinkedIn and other professional platforms. They demonstrate your proficiency in the course material.' },
    { q: 'Can I become an instructor?', a: 'Absolutely! Anyone with expertise can apply to become an instructor. Simply sign up, submit your course proposal, and our team will review it within 48 hours.' },
    { q: 'What payment methods do you accept?', a: 'We accept all major credit cards (Visa, Mastercard, Amex), PayPal, Apple Pay, and Google Pay. We also offer installment plans for premium courses.' },
    { q: 'Is there a money-back guarantee?', a: 'Yes, we offer a 30-day money-back guarantee on all courses. If you\'re not satisfied, we\'ll refund your purchase — no questions asked.' },
    { q: 'Can I access courses offline?', a: 'Yes! Our mobile app allows you to download course videos and access them offline. Perfect for learning on the go.' },
  ]

  return (
    <div className="overflow-hidden">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-[100vh] flex items-center bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-600/15 rounded-full blur-[150px] animate-pulse animate-delay-500" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/5 rounded-full blur-[200px]" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        {/* Floating decorative cards */}
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 right-[15%] hidden xl:block"
        >
          <div className="w-48 h-32 rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 backdrop-blur-xl border border-white/10 p-4">
            <div className="w-8 h-8 rounded-lg bg-pink-500/30 mb-2" />
            <div className="h-2 w-24 bg-white/20 rounded mb-1.5" />
            <div className="h-2 w-16 bg-white/10 rounded" />
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-40 left-[10%] hidden xl:block"
        >
          <div className="w-56 h-20 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 backdrop-blur-xl border border-white/10 p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/30 flex items-center justify-center">
              <FiAward className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="h-2 w-20 bg-white/20 rounded mb-1.5" />
              <div className="h-2 w-14 bg-white/10 rounded" />
            </div>
          </div>
        </motion.div>

        <div className="container-custom relative z-10 py-32 lg:py-0">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-sm font-medium mb-6">
                <FiZap className="w-4 h-4" />
                Trusted by 125,000+ learners worldwide
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-white leading-tight mb-6"
            >
              Learn Without{' '}
              <span className="relative">
                <span className="gradient-text-alt">Limits</span>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-pink-500 to-pink-400 rounded-full"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg lg:text-xl text-dark-400 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Access 580+ expert-led courses in development, design, data science, and more.
              Build real skills, earn certificates, and advance your career — all at your own pace.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/courses" className="btn-primary !py-4 !px-8 !text-base group">
                Explore Courses
                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/register" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 transition-all">
                <FiPlay className="w-5 h-5" />
                Start Free Trial
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-dark-500"
            >
              <span className="flex items-center gap-1"><FiCheck className="text-emerald-400" /> 30-day money back</span>
              <span className="flex items-center gap-1"><FiCheck className="text-emerald-400" /> Lifetime access</span>
              <span className="flex items-center gap-1"><FiCheck className="text-emerald-400" /> Certificate of completion</span>
              <span className="flex items-center gap-1"><FiCheck className="text-emerald-400" /> Expert instructors</span>
            </motion.div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-dark-950 to-transparent" />
      </section>

      {/* ==================== STATS SECTION ==================== */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom">
          <FadeInSection>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <StatCounter end={125000} label="Active Students" suffix="+" icon={FiUsers} />
              <StatCounter end={580} label="Expert Courses" suffix="+" icon={FiBookOpen} />
              <StatCounter end={120} label="Top Instructors" suffix="+" icon={FiAward} />
              <StatCounter end={97} label="Satisfaction Rate" suffix="%" icon={FiTrendingUp} />
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ==================== FEATURED COURSES ==================== */}
      <section className="section-padding bg-dark-50/50 dark:bg-dark-900/50">
        <div className="container-custom">
          <FadeInSection>
            <div className="text-center mb-12">
              <span className="badge-pink mb-4 inline-block">🔥 Top Picks</span>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-dark-900 dark:text-white mb-4">
                Featured Courses
              </h2>
              <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">
                Hand-picked courses by our editorial team. Start learning from the best instructors in the industry.
              </p>
            </div>
          </FadeInSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCourses.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>

          <FadeInSection className="text-center mt-10">
            <Link to="/courses" className="btn-outline group">
              Browse All Courses
              <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeInSection>
        </div>
      </section>

      {/* ==================== CATEGORIES ==================== */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom">
          <FadeInSection>
            <div className="text-center mb-12">
              <span className="badge-pink mb-4 inline-block">📂 Categories</span>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-dark-900 dark:text-white mb-4">
                Explore Top Categories
              </h2>
              <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">
                Find the perfect course in your area of interest. We offer courses across 10+ categories.
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat, i) => (
              <FadeInSection key={cat.id} delay={i * 0.05}>
                <Link
                  to={`/courses?category=${cat.slug}`}
                  className="group card-hover p-6 text-center"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-3xl mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                    {cat.icon}
                  </div>
                  <h3 className="font-semibold text-dark-900 dark:text-white text-sm mb-1">{cat.name}</h3>
                  <p className="text-xs text-dark-500">{cat.count} courses</p>
                </Link>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HOW IT WORKS ==================== */}
      <section className="section-padding bg-dark-50/50 dark:bg-dark-900/50">
        <div className="container-custom">
          <FadeInSection>
            <div className="text-center mb-16">
              <span className="badge-pink mb-4 inline-block">🚀 How It Works</span>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-dark-900 dark:text-white mb-4">
                Start Learning in 3 Steps
              </h2>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { icon: FiTarget, title: 'Find Your Course', desc: 'Browse our catalog of 580+ courses. Use filters to find the perfect course for your goals.', step: '01' },
              { icon: FiPlay, title: 'Learn at Your Pace', desc: 'Watch video lessons, complete exercises, and take quizzes. Learn anywhere, anytime.', step: '02' },
              { icon: FiAward, title: 'Get Certified', desc: 'Complete your course and earn a recognized certificate to showcase your new skills.', step: '03' },
            ].map((item, i) => (
              <FadeInSection key={i} delay={i * 0.15}>
                <div className="relative text-center">
                  <div className="text-6xl font-display font-bold text-pink-500/10 dark:text-pink-500/5 absolute -top-4 left-1/2 -translate-x-1/2">
                    {item.step}
                  </div>
                  <div className="relative">
                    <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center mx-auto mb-6 shadow-pink">
                      <item.icon className="w-9 h-9 text-white" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-dark-900 dark:text-white mb-3">{item.title}</h3>
                    <p className="text-dark-500 dark:text-dark-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS ==================== */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom">
          <FadeInSection>
            <div className="text-center mb-12">
              <span className="badge-pink mb-4 inline-block">💬 Testimonials</span>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-dark-900 dark:text-white mb-4">
                Loved by Learners Worldwide
              </h2>
              <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">
                Join thousands of satisfied students who have transformed their careers with EduPink.
              </p>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <FadeInSection key={t.id} delay={i * 0.1}>
                <div className="card p-6 h-full flex flex-col">
                  <div className="flex items-center gap-1 mb-4">
                    {[1,2,3,4,5].map(s => (
                      <FiStar key={s} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-dark-600 dark:text-dark-300 text-sm leading-relaxed flex-1 mb-4">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-dark-100 dark:border-dark-800">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarColor(t.name)} flex items-center justify-center`}>
                      <span className="text-white text-xs font-bold">{getInitials(t.name)}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-dark-900 dark:text-white">{t.name}</p>
                      <p className="text-xs text-dark-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== POPULAR INSTRUCTORS ==================== */}
      <section className="section-padding bg-dark-50/50 dark:bg-dark-900/50">
        <div className="container-custom">
          <FadeInSection>
            <div className="text-center mb-12">
              <span className="badge-pink mb-4 inline-block">👩‍🏫 Instructors</span>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-dark-900 dark:text-white mb-4">
                Learn from the Best
              </h2>
              <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">
                Our instructors are industry experts from top companies like Google, Amazon, Apple, and more.
              </p>
            </div>
          </FadeInSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {instructors.map((inst, i) => (
              <FadeInSection key={inst.id} delay={i * 0.1}>
                <div className="card-hover p-6 text-center">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${getAvatarColor(inst.name)} flex items-center justify-center mx-auto mb-4`}>
                    <span className="text-white text-2xl font-bold">{getInitials(inst.name)}</span>
                  </div>
                  <h3 className="font-semibold text-dark-900 dark:text-white mb-1">{inst.name}</h3>
                  <p className="text-sm text-dark-500 mb-3">{inst.title}</p>
                  <div className="flex items-center justify-center gap-1 mb-3">
                    <StarRating rating={inst.rating} size="xs" showValue={true} />
                  </div>
                  <div className="flex items-center justify-center gap-4 text-xs text-dark-500">
                    <span><strong className="text-dark-700 dark:text-dark-300">{formatNumber(inst.totalStudents)}</strong> students</span>
                    <span><strong className="text-dark-700 dark:text-dark-300">{inst.totalCourses}</strong> courses</span>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FAQ ==================== */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom max-w-3xl">
          <FadeInSection>
            <div className="text-center mb-12">
              <span className="badge-pink mb-4 inline-block">❓ FAQ</span>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-dark-900 dark:text-white mb-4">
                Frequently Asked Questions
              </h2>
            </div>
          </FadeInSection>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FadeInSection key={i} delay={i * 0.05}>
                <div className="card overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-semibold text-dark-900 dark:text-white pr-4">{faq.q}</span>
                    {openFaq === i
                      ? <FiChevronUp className="w-5 h-5 text-pink-500 shrink-0" />
                      : <FiChevronDown className="w-5 h-5 text-dark-400 shrink-0" />
                    }
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: openFaq === i ? 'auto' : 0, opacity: openFaq === i ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-dark-500 dark:text-dark-400 leading-relaxed">{faq.a}</p>
                  </motion.div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== NEWSLETTER / CTA ==================== */}
      <section className="section-padding bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-[150px]" />
        </div>
        <div className="container-custom relative z-10 max-w-2xl text-center">
          <FadeInSection>
            <div className="w-16 h-16 rounded-2xl bg-pink-500/20 flex items-center justify-center mx-auto mb-6">
              <FiMail className="w-8 h-8 text-pink-400" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
              Stay Ahead of the Curve
            </h2>
            <p className="text-dark-400 mb-8 leading-relaxed">
              Get weekly updates on new courses, learning tips, and exclusive discounts. Join 50,000+ subscribers.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); setEmail('') }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-5 py-3.5 rounded-xl bg-white/10 border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500 transition-all"
              />
              <button type="submit" className="btn-primary !py-3.5 whitespace-nowrap">
                Subscribe
                <FiArrowRight className="w-4 h-4" />
              </button>
            </form>
            <p className="text-xs text-dark-600 mt-4">No spam. Unsubscribe at any time.</p>
          </FadeInSection>
        </div>
      </section>
    </div>
  )
}
