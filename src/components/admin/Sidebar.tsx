'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  FaHome, FaLayerGroup, FaInfoCircle, FaStethoscope, 
  FaComments, FaImages, FaPhoneAlt, FaSearch, FaEnvelope, FaFingerprint, FaShieldAlt, FaPlus
} from 'react-icons/fa'

const navLinks = [
  { icon: <FaHome />, label: 'Analytics', href: '/admin' },
  { icon: <FaLayerGroup />, label: 'Hero Dynamics', href: '/admin/hero' },
  { icon: <FaInfoCircle />, label: 'Institutional', href: '/admin/about' },
  { icon: <FaStethoscope />, label: 'Clinical Services', href: '/admin/services' },
  { icon: <FaComments />, label: 'Clinical Feedback', href: '/admin/testimonials' },
  { icon: <FaImages />, label: 'Visual Assets', href: '/admin/gallery' },
  { icon: <FaPhoneAlt />, label: 'Communication', href: '/admin/contact' },
  { icon: <FaSearch />, label: 'SEO Protocol', href: '/admin/seo' },
  { icon: <FaEnvelope />, label: 'Patient Inquiries', href: '/admin/enquiries' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-80 admin-sidebar hidden lg:flex flex-col flex-shrink-0 z-50 border-r border-slate-800 bg-slate-950">
      {/* Brand Intelligence Module */}
      <div className="p-12 pb-16 flex flex-col gap-8">
        <div className="flex items-center gap-6 group">
          <div className="w-16 h-16 bg-primary text-white rounded-[1.5rem] flex items-center justify-center font-black text-3xl shadow-2xl shadow-primary/30 transition-all duration-700 group-hover:rotate-6 group-hover:scale-110">R</div>
          <div>
            <div className="text-3xl font-black tracking-[0.15em] text-white leading-none">RAJA</div>
            <div className="text-[10px] font-black text-primary tracking-[0.4em] uppercase mt-2 opacity-60">Surgical OS</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-8 py-2 space-y-3 overflow-y-auto scrollbar-hide">
        <div className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] mb-4">Core Clinical Modules</div>
        {navLinks.map((link) => {
          const isActive = pathname === link.href
          return (
            <Link 
              key={link.href} 
              href={link.href}
              className={`group flex items-center gap-6 px-8 py-5 rounded-[2rem] transition-all duration-700 relative overflow-hidden ${
                isActive 
                ? 'bg-primary text-white shadow-premium shadow-primary/20 scale-105' 
                : 'text-slate-500 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800'
              }`}
            >
              <span className={`text-2xl transition-all duration-700 ${isActive ? 'scale-110 rotate-6' : 'group-hover:text-primary scale-100'}`}>
                {link.icon}
              </span>
              <span className={`text-[14px] font-black tracking-tight transition-all duration-500 ${isActive ? 'translate-x-2' : 'group-hover:translate-x-2'}`}>
                {link.label}
              </span>
              {isActive && (
                <div className="ml-auto w-2 h-2 rounded-full bg-white animate-pulse" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Institutional Security Board */}
      <div className="p-10">
        <div className="bg-slate-900/50 p-8 rounded-[2.5rem] border border-slate-800 relative overflow-hidden group">
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all duration-1000" />
          <div className="flex items-center gap-4 mb-4">
             <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-primary border border-slate-700">
                <FaShieldAlt className="text-lg" />
             </div>
             <div>
                <div className="text-[9px] uppercase font-black tracking-[0.2em] text-slate-500 mb-0.5">Access Level</div>
                <div className="text-xs font-black text-white uppercase tracking-widest">Administrator</div>
             </div>
          </div>
          <div className="text-[10px] font-black text-primary/60 mt-4 border-t border-slate-800 pt-4 flex items-center justify-between">
            <span>Core Registry v2.5</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>
      </div>
    </aside>
  )
}

