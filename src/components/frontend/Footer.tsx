import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-blue border border-white/20 text-white rounded-lg flex items-center justify-center font-bold text-xl shadow-lg">R</div>
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-tight">Raja Hospital</span>
                <span className="text-[10px] uppercase tracking-widest text-brand-teal">రాజా హాస్పిటల్ · Hyderabad</span>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Compassionate, expert, and affordable healthcare for the families of Hyderabad — 24 hours a day, 7 days a week. Trusted by over 50,000 patients.
            </p>
            <div className="flex items-center gap-4">
               {[
                 { icon: <FaFacebookF />, href: '#' },
                 { icon: <FaInstagram />, href: '#' },
                 { icon: <FaYoutube />, href: '#' },
                 { icon: <FaWhatsapp />, href: '#' }
               ].map((s, i) => (
                 <a key={i} href={s.href} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-teal hover:text-white transition-all">
                    {s.icon}
                 </a>
               ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              {['About Us', 'Services', 'Why Choose Us', 'Patient Reviews', 'Gallery', 'Contact Us'].map(l => (
                <li key={l}><Link href={`#${l.toLowerCase().replace(/ /g, '')}`} className="hover:text-brand-teal transition-colors">→ {l}</Link></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-8">Specialties</h4>
            <ul className="space-y-4 text-gray-400">
              {['General Medicine', 'Maternity Care', 'Pediatrics', 'Diagnostic Lab', 'Emergency Care', 'Women\'s Health'].map(l => (
                <li key={l}><Link href="#services" className="hover:text-brand-teal transition-colors">→ {l}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-8">Contact Info</h4>
            <ul className="space-y-6 text-gray-400">
              <li className="flex gap-4">
                <span className="text-lg">📞</span>
                <div>
                   <div className="text-white font-bold text-sm">+91-40-1234-5678</div>
                   <div className="text-xs">24/7 Emergency Line</div>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-lg">✉️</span>
                <div>
                   <div className="text-white font-bold text-sm">info@rajahospital.in</div>
                   <div className="text-xs">Support Email</div>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-lg">📍</span>
                <div>
                   <div className="text-white font-bold text-sm">Hyderabad, Telangana</div>
                   <div className="text-xs">Pin: 500001</div>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-lg">🕐</span>
                <div>
                   <div className="text-white font-bold text-sm">Always Open</div>
                   <div className="text-xs">24 Hours / 7 Days</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-500">
           <div>© {currentYear} Raja Hospital. All rights reserved.</div>
           <div className="flex gap-8">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
           </div>
        </div>
      </div>
    </footer>
  )
}
