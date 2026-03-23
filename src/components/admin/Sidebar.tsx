'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  FaHome, FaLayerGroup, FaInfoCircle, FaStethoscope, 
  FaComments, FaImages, FaPhoneAlt, FaSearch, FaEnvelope 
} from 'react-icons/fa'

const navLinks = [
  { icon: <FaHome />, label: 'Dashboard', href: '/admin' },
  { icon: <FaLayerGroup />, label: 'Hero Section', href: '/admin/hero' },
  { icon: <FaInfoCircle />, label: 'About Section', href: '/admin/about' },
  { icon: <FaStethoscope />, label: 'Services', href: '/admin/services' },
  { icon: <FaComments />, label: 'Testimonials', href: '/admin/testimonials' },
  { icon: <FaImages />, label: 'Gallery', href: '/admin/gallery' },
  { icon: <FaPhoneAlt />, label: 'Contact Info', href: '/admin/contact' },
  { icon: <FaSearch />, label: 'SEO Manager', href: '/admin/seo' },
  { icon: <FaEnvelope />, label: 'Enquiries', href: '/admin/enquiries' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-brand-dark text-white hidden lg:flex flex-col flex-shrink-0">
      <div className="p-6 flex items-center gap-3 border-b border-white/10">
        <div className="w-8 h-8 bg-brand-blue rounded flex items-center justify-center font-bold">R</div>
        <div className="text-lg font-bold">Admin Panel</div>
      </div>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navLinks.map((link) => {
          const isActive = pathname === link.href
          return (
            <Link 
              key={link.href} 
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive ? 'bg-brand-blue text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className={isActive ? 'text-white' : 'text-brand-teal'}>{link.icon}</span>
              <span className="font-medium">{link.label}</span>
            </Link>
          )
        })}
      </nav>
      <div className="p-6 border-t border-white/10">
        <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">Developed for</div>
        <div className="text-sm font-bold text-gray-300">Raja Hospital</div>
      </div>
    </aside>
  )
}
