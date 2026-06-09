import { Link } from 'react-router-dom'
import { FiGithub, FiTwitter, FiLinkedin, FiYoutube, FiMail, FiMapPin, FiPhone, FiHeart } from 'react-icons/fi'

const footerLinks = {
  Platform: [
    { label: 'Browse Courses', path: '/courses' },
    { label: 'Become an Instructor', path: '/register' },
    { label: 'Student Dashboard', path: '/dashboard' },
    { label: 'Certificates', path: '/certificates' },
    { label: 'Pricing', path: '/courses' },
  ],
  Resources: [
    { label: 'Help Center', path: '#' },
    { label: 'Blog', path: '#' },
    { label: 'Documentation', path: '#' },
    { label: 'Community Forum', path: '#' },
    { label: 'Career Guides', path: '#' },
  ],
  Company: [
    { label: 'About Us', path: '#' },
    { label: 'Careers', path: '#' },
    { label: 'Contact', path: '#' },
    { label: 'Press', path: '#' },
    { label: 'Partners', path: '#' },
  ],
  Legal: [
    { label: 'Terms of Service', path: '#' },
    { label: 'Privacy Policy', path: '#' },
    { label: 'Cookie Policy', path: '#' },
    { label: 'Accessibility', path: '#' },
  ],
}

const socialLinks = [
  { icon: FiTwitter, href: '#', label: 'Twitter' },
  { icon: FiGithub, href: '#', label: 'GitHub' },
  { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
  { icon: FiYoutube, href: '#', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-950 text-dark-300">
      {/* Main Footer */}
      <div className="container-custom pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center shadow-pink">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="font-display font-bold text-xl text-white">
                Edu<span className="text-pink-500">Pink</span>
              </span>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed mb-6 max-w-sm">
              Empowering millions of learners worldwide with premium courses,
              expert instructors, and a world-class learning experience. Your future starts here.
            </p>
            {/* Contact Info */}
            <div className="space-y-2 text-sm">
              <a href="mailto:hello@edupink.com" className="flex items-center gap-2 text-dark-400 hover:text-pink-400 transition-colors">
                <FiMail className="w-4 h-4" /> hello@edupink.com
              </a>
              <span className="flex items-center gap-2 text-dark-400">
                <FiMapPin className="w-4 h-4" /> San Francisco, CA
              </span>
            </div>
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400 hover:bg-pink-500 hover:text-white transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-dark-400 hover:text-pink-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-800">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-dark-500">
            © {new Date().getFullYear()} EduPink. All rights reserved.
          </p>
          <p className="text-sm text-dark-500 flex items-center gap-1">
            Made with <FiHeart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" /> for learners everywhere
          </p>
        </div>
      </div>
    </footer>
  )
}
