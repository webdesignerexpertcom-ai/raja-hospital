'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaGlobe, FaSave, FaShieldAlt, FaRocket, FaFingerprint } from 'react-icons/fa'

export default function AdminContactPage() {
  const [data, setData] = useState<any>({
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    mapEmbed: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/admin/contact')
      .then(res => res.json())
      .then(d => {
        if (d && Object.keys(d).length > 0) setData(d)
        setLoading(false)
      })
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch('/api/admin/contact', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) toast.success('Institutional Gateway Protocol Synchronized')
      else toast.error('Synchronization Protocol Failure')
    } catch {
      toast.error('Network Intelligence Error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="w-12 h-12 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-fade-up">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <div className="section-label">Strategic Gateway</div>
          <h1 className="text-5xl font-black tracking-tighter text-foreground mb-3">Institutional <span className="text-primary italic font-serif">Contact.</span></h1>
          <p className="text-xl text-muted-foreground font-medium">Coordinate the hospital's elite communication protocols and global coordinate indexing.</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-premium px-12 py-5 flex items-center gap-4 group">
          <FaSave className={`text-sm ${saving ? 'animate-pulse' : 'group-hover:scale-110 transition-transform'}`} /> 
          {saving ? 'Synchronizing...' : 'Log Infrastructure'}
        </button>
      </div>

      <form onSubmit={handleSave} className="glass-panel p-10 lg:p-16 relative overflow-hidden border-none shadow-premium bg-white dark:bg-slate-900 rounded-[3rem]">
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] -mr-40 -mt-40 transition-transform group-hover:scale-110 duration-1000" />
        
        <div className="relative z-10 grid lg:grid-cols-2 gap-16">
           <div className="space-y-12">
              <div className="flex items-center gap-5">
                 <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-3xl shadow-lg animate-float">
                   <FaFingerprint />
                 </div>
                 <div>
                   <h3 className="text-3xl font-black text-foreground tracking-tight">Signal Channels</h3>
                   <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-1.5 opacity-60">Communication Node Registry</div>
                 </div>
              </div>

              <div className="space-y-10">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1 flex items-center gap-3">
                    <FaPhoneAlt className="text-primary/40" /> Clinical Hotlines
                  </label>
                  <input required value={data.phone} onChange={e => setData({...data, phone: e.target.value})} className="input-stunning" placeholder="+91 00000 00000" />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1 flex items-center gap-3">
                    <FaWhatsapp className="text-primary/40" /> WhatsApp Interface
                  </label>
                  <input required value={data.whatsapp} onChange={e => setData({...data, whatsapp: e.target.value})} className="input-stunning" placeholder="+91 00000 00000" />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1 flex items-center gap-3">
                    <FaEnvelope className="text-primary/40" /> Institutional Email
                  </label>
                  <input required type="email" value={data.email} onChange={e => setData({...data, email: e.target.value})} className="input-stunning" placeholder="info@rajahospital.com" />
                </div>
              </div>
           </div>
           
           <div className="space-y-12">
              <div className="flex items-center gap-5">
                 <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-3xl shadow-lg animate-float">
                   <FaMapMarkerAlt />
                 </div>
                 <div>
                   <h3 className="text-3xl font-black text-foreground tracking-tight">Geo-Coordinates</h3>
                   <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-1.5 opacity-60">Hospital Location Intelligence</div>
                 </div>
              </div>

              <div className="space-y-10">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Physical Identity (Address)</label>
                  <textarea rows={4} required value={data.address} onChange={e => setData({...data, address: e.target.value})} className="input-stunning resize-none h-[150px] py-6" placeholder="Document full institutional coordinates..."></textarea>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1 flex items-center gap-3">
                    <FaGlobe className="text-primary/40" /> Google Maps Meta-URL
                  </label>
                  <input value={data.mapEmbed} onChange={e => setData({...data, mapEmbed: e.target.value})} className="input-stunning text-[10px] font-mono italic" placeholder="https://www.google.com/maps/embed?..." />
                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.15em] opacity-40 mt-2">Log the 'src' index from the Google Maps integration protocol.</p>
                </div>
              </div>
           </div>
        </div>

        <div className="mt-16 pt-12 border-t border-slate-100 dark:border-white/5 flex flex-col lg:flex-row items-center justify-between gap-10">
           <div className="flex items-center gap-10">
              <div className="flex -space-x-4">
                 {[1,2,3].map(i => (
                   <div key={i} className="w-12 h-12 rounded-2xl border-4 border-white dark:border-slate-900 bg-slate-100 dark:bg-white/5 animate-pulse" />
                 ))}
              </div>
              <div className="text-sm font-black text-foreground tracking-tight">Institutional identity synchronization authorized.</div>
           </div>
           
           <button type="submit" disabled={saving} className="btn-premium px-14 py-6 text-sm flex items-center gap-4 group">
             {saving ? 'Synchronizing Pipeline...' : 'Commit Gateway Infrastructure'}
             <FaRocket className="opacity-40 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </form>
    </div>
  )
}
