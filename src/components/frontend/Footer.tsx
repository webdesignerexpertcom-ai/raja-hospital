import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp, FaArrowRight, FaHospital, FaHeartbeat, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClinicMedical } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const links = [
    { title: 'Institutional', items: ['Identity', 'Advantage', 'Patient Stories', 'Gallery', 'Contact'] },
    { title: 'Clinical Unit', items: ['General Medicine', 'Maternity Center', 'Pediatric Unit', 'Clinical Diagnostics', 'Emergency 24/7'] }
  ]

  return (
    <footer className="pt-32 pb-16 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container relative z-10">
        <div className="glass-panel p-10 lg:p-20 rounded-[4rem] border-white/60 dark:border-white/10 shadow-premium">
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-24 mb-20">
            
            {/* Brand Intelligence */}
            <div className="lg:col-span-5 space-y-10">
              <Link href="/" className="flex items-center gap-5 group">
                <div className="w-14 h-14 bg-primary text-white rounded-[1.25rem] flex items-center justify-center font-black text-2xl shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform duration-500">R</div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-foreground tracking-tighter leading-tight">Raja Hospital</span>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary opacity-80">Hyderabad · Excellence Defined</span>
                </div>
              </Link>
              <p className="text-xl text-muted-foreground font-medium leading-relaxed max-w-md">
                Uniting clinical brilliance with human compassion to redefine the healthcare experience in Hyderabad. Trusted by over 50,000 families.
              </p>
              <div className="flex items-center gap-4">
                 {[
                   { icon: <FaFacebookF />, href: '#' },
                   { icon: <FaInstagram />, href: '#' },
                   { icon: <FaYoutube />, href: '#' },
                   { icon: <FaWhatsapp />, href: '#' }
                 ].map((s, i) => (
                   <a key={i} href={s.href} className="w-12 h-12 rounded-2xl glass-panel border-white/40 dark:border-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white hover:scale-110 transition-all duration-500">
                      {s.icon}
                   </a>
                 ))}
              </div>
            </div>

            {/* Link Matrix */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-10">
              {links.map((group, idx) => (
                <div key={idx}>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-8">{group.title}</h4>
                  <ul className="space-y-5">
                    {group.items.map(l => (
                      <li key={l}>
                        <Link 
                          href={`#${l.toLowerCase().replace(/ /g, '')}`} 
                          className="text-sm font-black text-muted-foreground hover:text-primary transition-all duration-300 flex items-center gap-2 group/link"
                        >
                          <FaArrowRight className="text-[8px] opacity-0 group-hover/link:opacity-100 -translate-x-2 group-hover/link:translate-x-0 transition-all" />
                          {l}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Support Protocol */}
            <div className="lg:col-span-3">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-8">Clinical Support</h4>
              <ul className="space-y-8">
                <li className="flex items-center gap-5 group">
                  <div className="w-12 h-12 glass-panel border-none rounded-2xl flex items-center justify-center text-xl text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500 shadow-premium">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <div className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">24/7 Hotline</div>
                    <a href="tel:+914012345678" className="text-lg font-black text-foreground tracking-tighter hover:text-primary transition-colors">+91 40 1234 5678</a>
                  </div>
                </li>
                <li className="flex items-center gap-5 group">
                  <div className="w-12 h-12 glass-panel border-none rounded-2xl flex items-center justify-center text-xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500 shadow-premium">
                    <FaEnvelope />
                  </div>
                  <div>
                    <div className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">Dispatch Email</div>
                    <a href="mailto:info@rajahospital.in" className="text-lg font-black text-foreground tracking-tighter hover:text-primary transition-colors">care@raja.clinic</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Legal Bar */}
          <div className="pt-12 border-t border-slate-100 dark:border-white/5 flex flex-col lg:row items-center justify-between gap-8">
             <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-10">
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                   <FaClinicMedical className="text-primary" /> © {currentYear} Raja Hospital Systems
                </div>
                <div className="h-4 w-[1px] bg-slate-200 dark:bg-white/10 hidden lg:block" />
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                   <FaHeartbeat className="text-red-500" /> Center of Excellence
                </div>
             </div>
             
             <div className="flex gap-10">
                {['Privacy Architecture', 'Patient Transparency'].map(l => (
                  <Link key={l} href="#" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors">{l}</Link>
                ))}
             </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
