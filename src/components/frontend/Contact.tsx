'use client'
import { useState } from 'react'
import { toast } from 'react-hot-toast'
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaEnvelope, FaPaperPlane, FaClipboardList, FaCheckCircle } from 'react-icons/fa'

export default function Contact({ info }: { info: any }) {
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries())

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        toast.success('Communication dispatched successfully!')
        ;(e.target as HTMLFormElement).reset()
      } else {
        toast.error('Dispatch failed. Please retry.')
      }
    } catch (err) {
      toast.error('System synchronization error.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-24 lg:py-44 relative bg-slate-50/30 dark:bg-transparent overflow-hidden">
      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-up">
          <div className="section-label">Connect Globally</div>
          <h2 className="text-gradient mb-8 leading-[1.1]">
            Seamless <span className="text-primary font-serif italic">Communication.</span>
          </h2>
          <p className="text-xl text-muted-foreground font-medium">
            Our specialized coordinators are available 24/7 to manage your medical inquiries with clinical precision.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
          {/* Left: Communication Hub */}
          <div className="space-y-10 flex flex-col justify-between animate-fade-up">
            <div className="grid sm:grid-cols-2 gap-4">
               {[
                 { icon: <FaMapMarkerAlt />, label: 'Location', val: info?.address || 'Hyderabad, Telangana', color: 'text-primary' },
                 { icon: <FaPhoneAlt />, label: 'Clinical Line', val: info?.phone || '+91 40 1234 5678', link: `tel:${info?.phone}`, color: 'text-emerald-500' },
                 { icon: <FaWhatsapp />, label: 'Instant Care', val: info?.whatsapp || 'WhatsApp Dispatch', link: `https://wa.me/${info?.whatsapp?.replace(/[^0-9]/g, '')}`, color: 'text-green-500' },
                 { icon: <FaEnvelope />, label: 'Expert Mail', val: info?.email || 'info@rajahospital.in', link: `mailto:${info?.email}`, color: 'text-blue-500' }
               ].map((c, i) => (
                 <div key={i} className="glass-card flex flex-col p-8 group border-none shadow-premium hover:shadow-primary/5">
                    <div className={`text-2xl mb-6 transition-transform duration-500 group-hover:scale-125 ${c.color}`}>{c.icon}</div>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-2">{c.label}</div>
                    {c.link ? (
                      <a href={c.link} className="text-lg font-black text-foreground tracking-tighter hover:text-primary transition-colors block break-words">{c.val}</a>
                    ) : (
                      <div className="text-lg font-black text-foreground tracking-tighter leading-tight">{c.val}</div>
                    )}
                 </div>
               ))}
            </div>

            <div className="rounded-[3rem] overflow-hidden border-8 border-white dark:border-white/5 shadow-2xl relative flex-grow min-h-[300px] group">
               {info?.mapEmbed ? (
                 <iframe 
                   src={info.mapEmbed}
                   width="100%" height="100%" style={{ border: 0, filter: 'grayscale(1) contrast(1.1) brightness(0.95)' }} allowFullScreen loading="lazy" 
                   title="Raja Hospital Location"
                   className="grayscale hover:grayscale-0 transition-all duration-1000"
                 ></iframe>
               ) : (
                 <div className="w-full h-full bg-slate-50 dark:bg-white/5 flex items-center justify-center text-primary/10 italic">Interactive Geo-Matrix Not Configured</div>
               )}
               {/* Map Overlay Badge */}
               <div className="absolute top-6 left-6 glass-panel py-2 px-4 rounded-full border-white/40 flex items-center gap-2 animate-float">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary">Live Geo-Location</span>
               </div>
            </div>
          </div>

          {/* Right: Dispatch Engine */}
          <div className="glass-panel p-10 lg:p-14 rounded-[4rem] border-white/60 dark:border-white/10 shadow-premium animate-fade-up relative overflow-hidden" style={{ animationDelay: '0.2s' }}>
             {/* Decorative Form Background */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none" />
             
             <h3 className="text-3xl font-black text-foreground tracking-tight mb-10 flex items-center gap-4">
               <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center text-xl">
                 <FaClipboardList />
               </div>
               Clinical Dispatch
             </h3>

             <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-primary uppercase tracking-[0.25em] ml-1">Identity Details</label>
                    <input name="name" type="text" required placeholder="Full Name" className="input-stunning" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-primary uppercase tracking-[0.25em] ml-1">Contact Protocol</label>
                    <input name="phone" type="tel" required placeholder="Phone Matrix" className="input-stunning" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary uppercase tracking-[0.25em] ml-1">Digital Coordinates</label>
                  <input name="email" type="email" placeholder="Email Address (Optional)" className="input-stunning" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary uppercase tracking-[0.25em] ml-1">Clinical Department</label>
                  <select name="service" className="input-stunning appearance-none bg-white dark:bg-slate-900 cursor-pointer">
                    <option value="">General Medical Inquiry</option>
                    <option value="maternity">Maternity Center</option>
                    <option value="pediatrics">Pediatric Unit</option>
                    <option value="emergency">24/7 Emergency Care</option>
                    <option value="diagnostics">Clinical Diagnostics</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary uppercase tracking-[0.25em] ml-1">Clinical Narrative</label>
                  <textarea name="message" required rows={4} placeholder="Detailed medical query or concern..." className="input-stunning resize-none py-5"></textarea>
                </div>
                <button type="submit" disabled={loading} className="w-full btn-premium py-6 text-lg justify-center gap-4 group disabled:opacity-50">
                   {loading ? (
                     <span className="flex items-center gap-2">
                       <span className="animate-spin text-2xl">⚡</span> Synchronizing...
                     </span>
                   ) : (
                     <>
                       Dispatch Message <FaPaperPlane className="text-base group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                     </>
                   )}
                </button>
             </form>
             
             {/* Security Badge */}
             <div className="mt-10 flex items-center justify-center gap-2 text-muted-foreground opacity-60">
                <FaCheckCircle className="text-emerald-500" />
                <span className="text-[9px] font-black uppercase tracking-[0.25em]">256-Bit SSL Cloud-Secured Dispatch</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}
