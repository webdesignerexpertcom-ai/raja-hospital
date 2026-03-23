'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { FaPlus, FaTrash, FaStar, FaTimes, FaQuoteLeft, FaUserEdit, FaShieldAlt, FaRocket, FaHeart } from 'react-icons/fa'

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    role: 'Patient',
    review: '',
    rating: 5,
    active: true
  })

  const fetchTestimonials = async () => {
    const res = await fetch('/api/admin/testimonials')
    const data = await res.json()
    setTestimonials(data)
    setLoading(false)
  }

  useEffect(() => { fetchTestimonials() }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/admin/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        toast.success('Clinical Feedback Synchronized')
        setShowForm(false)
        setFormData({ name: '', role: 'Patient', review: '', rating: 5, active: true })
        fetchTestimonials()
      }
    } catch {
      toast.error('System Synchronization Failure')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Authorize archival of this clinical feedback?')) return
    try {
      const res = await fetch(`/api/admin/testimonials/${id}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Feedback Erased from Pipeline')
        fetchTestimonials()
      }
    } catch {
      toast.error('Archival Protocol Failure')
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
          <div className="section-label">Trust Architecture</div>
          <h1 className="text-5xl font-black tracking-tighter text-foreground mb-3">Clinical <span className="text-primary italic font-serif">Feedback.</span></h1>
          <p className="text-xl text-muted-foreground font-medium">Coordinate and curate authentic testimonials from the Raja Hospital clinical community.</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-premium px-10 py-5 flex items-center gap-3">
            <FaPlus className="text-sm" /> Register New Feedback
          </button>
        )}
      </div>

      {showForm && (
        <div className="relative animate-fade-up">
          <form onSubmit={handleSubmit} className="glass-panel p-10 lg:p-16 space-y-12 relative overflow-hidden border-none shadow-premium">
             <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] -mr-40 -mt-40" />
             
             <button type="button" onClick={() => setShowForm(false)} className="absolute top-10 right-10 w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-50 dark:bg-white/5 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-all duration-500 shadow-sm z-20">
               <FaTimes />
             </button>
             
             <div className="relative z-10">
               <div className="flex items-center gap-5 mb-14">
                 <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-3xl shadow-lg animate-float">
                   <FaUserEdit />
                 </div>
                 <div>
                   <h3 className="text-3xl font-black text-foreground tracking-tight">Record Patient Review</h3>
                   <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-1.5 opacity-60">Identity & Testimony Authorization</div>
                 </div>
               </div>
               
               <div className="grid lg:grid-cols-2 gap-12">
                  <div className="space-y-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Patient Designation</label>
                      <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="input-stunning" placeholder="e.g. Rahul Sharma" />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Clinical Context / Role</label>
                      <input value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="input-stunning" placeholder="e.g. Orthopedic Patient, Hyderabad" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Experience Testimony</label>
                    <textarea rows={6} required value={formData.review} onChange={e => setFormData({...formData, review: e.target.value})} className="input-stunning resize-none h-[184px] py-6" placeholder="Document the clinical experience..." />
                  </div>
               </div>

               <div className="flex flex-col lg:flex-row items-center justify-between gap-10 mt-14 pt-12 border-t border-slate-100 dark:border-white/5">
                  <div className="flex items-center gap-12">
                    <div className="space-y-4">
                       <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Satisfaction Index</label>
                       <div className="flex gap-3">
                          {[1,2,3,4,5].map(v => (
                            <button key={v} type="button" onClick={() => setFormData({...formData, rating: v})} className={`text-4xl transition-all duration-500 transform ${formData.rating >= v ? 'text-yellow-400 scale-110 rotate-6 drop-shadow-glow' : 'text-slate-200 dark:text-white/10'}`}><FaStar /></button>
                          ))}
                       </div>
                    </div>
                    <label className="flex items-center gap-4 cursor-pointer group pt-8">
                       <input type="checkbox" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} className="w-8 h-8 rounded-2xl text-primary border-slate-200 dark:border-white/10 focus:ring-primary/20 transition-all bg-white dark:bg-slate-900 shadow-inner" />
                       <div>
                         <div className="text-sm font-black text-foreground group-hover:text-primary transition-colors">Portal Visibility</div>
                         <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Global Rep Network</div>
                       </div>
                    </label>
                  </div>

                  <button type="submit" className="btn-premium px-14 py-6 text-sm flex items-center gap-4 group">
                    Synchronize Testimony <FaRocket className="group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>
             </div>
          </form>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-10">
        {testimonials.map((t) => (
          <div key={t._id} className="glass-panel group relative p-10 lg:p-14 transition-all duration-700 hover:-translate-y-4 border-none shadow-premium bg-white dark:bg-slate-900">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-1000" />
             
             <button onClick={() => handleDelete(t._id)} className="absolute top-8 right-8 w-12 h-12 glass-panel border-none bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100 shadow-xl scale-90 group-hover:scale-100"><FaTrash /></button>
             
             <div className="flex gap-1.5 mb-10 relative z-10 transition-transform group-hover:scale-105 duration-500 origin-left">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={`text-xl ${i < t.rating ? 'text-yellow-400 drop-shadow-glow' : 'text-slate-200 dark:text-white/10'}`} />
                ))}
             </div>
             
             <div className="relative mb-12">
               <FaQuoteLeft className="absolute -top-6 -left-4 text-6xl text-primary/10 transition-transform group-hover:rotate-12 duration-700" />
               <p className="text-foreground font-medium italic leading-relaxed relative z-10 pl-8 text-xl tracking-tight group-hover:text-foreground transition-colors duration-500">"{t.review}"</p>
             </div>
             
             <div className="flex items-center gap-6 pt-10 border-t border-slate-100 dark:border-white/5 relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-blue-600 shadow-xl shadow-primary/20 rounded-[1.75rem] flex items-center justify-center text-2xl font-black text-white transform group-hover:rotate-6 transition-all duration-500">
                  {t.name.charAt(0)}
                </div>
                <div>
                   <div className="text-xl font-black text-foreground tracking-tighter leading-none mb-1.5 group-hover:text-primary transition-colors duration-500">{t.name}</div>
                   <div className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.3em] flex items-center gap-2">
                      <FaHeart className="text-red-500/40" /> {t.role}
                   </div>
                </div>
                <div className="ml-auto">
                   <div className={`px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 ${t.active ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-100 dark:bg-white/5 text-muted-foreground'}`}>
                    <span className={`w-2 h-2 rounded-full ${t.active ? 'bg-emerald-500 animate-pulse' : 'bg-muted-foreground'}`} />
                    {t.active ? 'System Live' : 'Archived'}
                   </div>
                </div>
             </div>
          </div>
        ))}
        {testimonials.length === 0 && (
          <div className="col-span-full py-40 text-center glass-panel border-none shadow-premium bg-slate-50/50 dark:bg-white/5">
             <div className="w-24 h-24 bg-white dark:bg-slate-900 shadow-xl rounded-[2.5rem] flex items-center justify-center text-4xl mx-auto mb-8 text-muted-foreground/20 border border-slate-100 dark:border-white/5 animate-float">
                <FaStar />
             </div>
             <h3 className="text-2xl font-black text-foreground mb-3 tracking-tighter">Feedback Registry Exhausted</h3>
             <p className="text-muted-foreground font-medium text-lg">No clinical testimonials have been authorized for synchronization yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}

