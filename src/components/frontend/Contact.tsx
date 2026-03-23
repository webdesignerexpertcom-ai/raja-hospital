'use client'
import { useState } from 'react'
import { toast } from 'react-hot-toast'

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
        toast.success('Message sent successfully!')
        ;(e.target as HTMLFormElement).reset()
      } else {
        toast.error('Failed to send message.')
      }
    } catch (err) {
      toast.error('Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <span className="section-label">Reach Us</span>
          <h2 className="section-title">
            Get in Touch <span className="gradient-text">Today</span>
          </h2>
          <p className="section-subtitle">
            We're here 24/7. Reach out to book an appointment, ask a question, or request emergency care.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info + Map */}
          <div className="space-y-8 animate-fade-up">
            <div className="grid sm:grid-cols-2 gap-6">
               {[
                 { icon: '📍', label: 'Address', val: info?.address || 'Raja Hospital, Hyderabad, Telangana' },
                 { icon: '📞', label: 'Phone', val: info?.phone || '+91-40-1234-5678', link: `tel:${info?.phone}` },
                 { icon: '📱', label: 'WhatsApp', val: info?.whatsapp || '+91-40-1234-5678', link: `https://wa.me/${info?.whatsapp?.replace(/[^0-9]/g, '')}` },
                 { icon: '✉️', label: 'Email', val: info?.email || 'info@rajahospital.in', link: `mailto:${info?.email}` }
               ].map((c, i) => (
                 <div key={i} className="bg-brand-bg p-6 rounded-2xl border border-gray-100">
                    <div className="text-2xl mb-3">{c.icon}</div>
                    <div className="font-bold text-brand-dark mb-1">{c.label}</div>
                    {c.link ? (
                      <a href={c.link} className="text-sm text-gray-500 hover:text-brand-teal transition-colors block break-words">{c.val}</a>
                    ) : (
                      <div className="text-sm text-gray-500 leading-relaxed">{c.val}</div>
                    )}
                 </div>
               ))}
            </div>

            <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 aspect-video relative">
               {info?.mapEmbed ? (
                 <iframe 
                   src={info.mapEmbed}
                   width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" 
                   title="Raja Hospital Location"
                 ></iframe>
               ) : (
                 <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400 italic">Map not configured</div>
               )}
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-gray-50 animate-fade-up" style={{ animationDelay: '0.2s' }}>
             <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
               <span className="w-10 h-10 bg-brand-teal/10 text-brand-teal rounded-lg flex items-center justify-center text-lg">📋</span>
               Send Us a Message
             </h3>
             <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-blue uppercase tracking-wider ml-1">Full Name *</label>
                    <input name="name" type="text" required placeholder="John Doe" className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-brand-teal focus:ring-4 focus:ring-brand-teal/10 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-blue uppercase tracking-wider ml-1">Phone Number *</label>
                    <input name="phone" type="tel" required placeholder="+91 XXXXX XXXXX" className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-brand-teal focus:ring-4 focus:ring-brand-teal/10 outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-blue uppercase tracking-wider ml-1">Email Address</label>
                  <input name="email" type="email" placeholder="john@example.com" className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-brand-teal focus:ring-4 focus:ring-brand-teal/10 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-blue uppercase tracking-wider ml-1">Service Required</label>
                  <select name="service" className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-brand-teal focus:ring-4 focus:ring-brand-teal/10 outline-none transition-all bg-white">
                    <option value="">General Consultation</option>
                    <option value="maternity">Maternity Care</option>
                    <option value="pediatrics">Pediatrics</option>
                    <option value="emergency">Emergency Care</option>
                    <option value="diagnostics">Diagnostics</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-blue uppercase tracking-wider ml-1">Message *</label>
                  <textarea name="message" required rows={4} placeholder="Describe your concern or query..." className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-brand-teal focus:ring-4 focus:ring-brand-teal/10 outline-none transition-all resize-none"></textarea>
                </div>
                <button type="submit" disabled={loading} className="w-full btn-primary justify-center text-lg disabled:opacity-50">
                  {loading ? 'Sending...' : '📨 Send Message'}
                </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  )
}
