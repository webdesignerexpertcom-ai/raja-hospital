'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import ImageUpload from '@/components/admin/ImageUpload'
import { FaSave, FaMagic, FaRocket, FaShieldAlt, FaEye } from 'react-icons/fa'

export default function AdminHeroPage() {
  const [data, setData] = useState<any>({
    title: '',
    titleHighlight: '',
    subtitle: '',
    badge: '',
    cta1Text: 'Book Appointment',
    cta1Link: '#contact',
    cta2Text: 'Call Now',
    cta2Link: 'tel:+914012345678',
    bgImage: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/admin/hero')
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
      const res = await fetch('/api/admin/hero', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) toast.success('Institutional Identity Synchronized')
      else toast.error('Update Request Denied')
    } catch {
      toast.error('Network Synchronization Failure')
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
    <div className="max-w-6xl mx-auto space-y-12 animate-fade-up">
      <div className="flex flex-col lg:row lg:items-center justify-between gap-8">
        <div>
          <div className="section-label">Identity Architecture</div>
          <h1 className="text-5xl font-black tracking-tighter text-foreground mb-3">Hero <span className="text-primary italic font-serif">Dynamics.</span></h1>
          <p className="text-xl text-muted-foreground font-medium">Configure the elite visual gateway of Raja Hospital's digital presence.</p>
        </div>
        <div className="flex items-center gap-4">
           <button onClick={handleSave} disabled={saving} className="btn-premium py-5 px-10 flex items-center gap-3">
             <FaRocket className={`text-base transition-transform ${saving ? 'animate-bounce' : ''}`} /> 
             {saving ? 'Synchronizing...' : 'Push Updates'}
           </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div className="glass-panel p-10 lg:p-14 space-y-10 border-none shadow-premium">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-xl shadow-lg animate-float">
                  <FaMagic />
                </div>
                <h3 className="text-2xl font-black text-foreground tracking-tight">Narrative Design</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary uppercase tracking-[.25em] ml-1">Universal Title</label>
                  <input 
                    type="text" required value={data.title}
                    onChange={e => setData({...data, title: e.target.value})}
                    className="input-stunning"
                    placeholder="e.g. Compassionate Care For"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary uppercase tracking-[.25em] ml-1">Accent Highlighting</label>
                  <input 
                    type="text" required value={data.titleHighlight}
                    onChange={e => setData({...data, titleHighlight: e.target.value})}
                    className="input-stunning italic"
                    placeholder="e.g. Your Family"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-primary uppercase tracking-[.25em] ml-1">Executive Subtitle</label>
                <textarea 
                  rows={4} required value={data.subtitle}
                  onChange={e => setData({...data, subtitle: e.target.value})}
                  className="input-stunning resize-none py-5"
                  placeholder="Articulate the institutional mission..."
                ></textarea>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-primary uppercase tracking-[.25em] ml-1">Distinction Badge</label>
                <div className="relative">
                  <input 
                    type="text" value={data.badge}
                    onChange={e => setData({...data, badge: e.target.value})}
                    className="input-stunning pl-14"
                    placeholder="24/7 Advanced Emergency Services"
                  />
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-primary opacity-40">✨</div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-10 lg:p-14 space-y-10 border-none shadow-premium">
               <h3 className="text-2xl font-black text-foreground tracking-tight mb-8">Interaction Protocol</h3>
               <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-6 p-10 rounded-[3rem] bg-slate-50 dark:bg-white/5 border-none shadow-inner">
                    <div className="text-[10px] font-black text-primary uppercase tracking-[0.25em] mb-2">Primary CTA</div>
                    <input type="text" value={data.cta1Text} onChange={e => setData({...data, cta1Text: e.target.value})} className="input-stunning bg-white dark:bg-slate-900" placeholder="Label" />
                    <input type="text" value={data.cta1Link} onChange={e => setData({...data, cta1Link: e.target.value})} className="input-stunning bg-white dark:bg-slate-900 text-xs font-mono" placeholder="Internal/External URI" />
                  </div>
                  <div className="space-y-6 p-10 rounded-[3rem] bg-slate-50 dark:bg-white/5 border-none shadow-inner">
                    <div className="text-[10px] font-black text-primary uppercase tracking-[0.25em] mb-2">Secondary CTA</div>
                    <input type="text" value={data.cta2Text} onChange={e => setData({...data, cta2Text: e.target.value})} className="input-stunning bg-white dark:bg-slate-900" placeholder="Label" />
                    <input type="text" value={data.cta2Link} onChange={e => setData({...data, cta2Link: e.target.value})} className="input-stunning bg-white dark:bg-slate-900 text-xs font-mono" placeholder="Internal/External URI" />
                  </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-10">
            <div className="glass-panel p-10 border-none shadow-premium relative overflow-hidden group">
              <h3 className="text-xl font-black text-foreground tracking-tight mb-8 flex items-center gap-3">
                 <FaEye className="text-primary text-sm" /> Visual Matrix
              </h3>
              <ImageUpload 
                value={data.bgImage} 
                onChange={(url) => setData({...data, bgImage: url})} 
              />
              <div className="mt-8 p-6 bg-slate-50 dark:bg-white/5 rounded-3xl">
                 <p className="text-[10px] text-muted-foreground leading-relaxed font-black uppercase tracking-[0.2em]">
                   Optimal Resolution: 2560x1440px<br/>Supported: High-End WEBP / JPEG
                 </p>
              </div>
            </div>

            <div className="glass-panel p-10 bg-primary/5 border-none shadow-premium relative overflow-hidden">
              <FaShieldAlt className="absolute -bottom-6 -right-6 text-7xl text-primary/10 rotate-12" />
              <h4 className="text-xs font-black text-primary mb-4 uppercase tracking-[0.3em]">Protocol Status</h4>
              <p className="text-sm text-foreground font-black italic tracking-tight leading-relaxed relative z-10">
                Data mutations are synchronized with the front-end rendering cluster via encrypted sockets upon saving.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

