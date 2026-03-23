'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { FaPlus, FaTrash, FaEdit, FaTimes, FaStethoscope, FaArrowRight, FaShieldAlt, FaRocket, FaEye } from 'react-icons/fa'

export default function AdminServicesPage() {
  const [services, setServices] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: '🩺',
    order: 0,
    active: true
  })

  const fetchServices = async () => {
    const res = await fetch('/api/admin/services')
    const data = await res.json()
    setServices(data)
    setLoading(false)
  }

  useEffect(() => { fetchServices() }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const method = editingId ? 'PUT' : 'POST'
    const url = editingId ? `/api/admin/services/${editingId}` : '/api/admin/services'

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        toast.success(editingId ? 'Clinical Record Refined' : 'New Specialty Synchronized')
        setShowForm(false)
        setEditingId(null)
        setFormData({ title: '', description: '', icon: '🩺', order: 0, active: true })
        fetchServices()
      }
    } catch {
      toast.error('Clinical OS Protocol Failure')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Proceed with clinical record erasure?')) return
    try {
      const res = await fetch(`/api/admin/services/${id}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Clinical Record Erased')
        fetchServices()
      }
    } catch {
      toast.error('Erasure Operation Failed')
    }
  }

  const startEdit = (service: any) => {
    setEditingId(service._id)
    setFormData({
      title: service.title,
      description: service.description,
      icon: service.icon,
      order: service.order,
      active: service.active
    })
    setShowForm(true)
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
          <div className="section-label">Inventory Architecture</div>
          <h1 className="text-5xl font-black tracking-tighter text-foreground mb-3">Clinical <span className="text-primary italic font-serif">Services.</span></h1>
          <p className="text-xl text-muted-foreground font-medium">Coordinate the elite medical specialties and surgical offerings of the institution.</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-premium px-10 py-5 flex items-center gap-3">
            <FaPlus className="text-sm" /> Add Clinical Specialty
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
                   <FaStethoscope />
                 </div>
                 <div>
                   <h3 className="text-3xl font-black text-foreground tracking-tight">{editingId ? 'Refine Specialty Protocol' : 'Initialize Clinical Service'}</h3>
                   <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-1.5 opacity-60">Record Definition Authority</div>
                 </div>
               </div>
               
               <div className="grid lg:grid-cols-2 gap-12">
                  <div className="space-y-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Specialty Identity</label>
                      <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="input-stunning" placeholder="e.g. Advanced Cardiology" />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Visual Symbol (Clinical Glyph)</label>
                      <input required value={formData.icon} onChange={e => setFormData({...formData, icon: e.target.value})} className="input-stunning" placeholder="🩺" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Clinical Overview Architecture</label>
                    <textarea rows={6} required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="input-stunning resize-none h-[184px] py-6" placeholder="Articulate the comprehensive clinical scope..." />
                  </div>
               </div>

               <div className="flex flex-col lg:flex-row items-center justify-between gap-10 mt-14 pt-12 border-t border-slate-100 dark:border-white/5">
                  <div className="flex items-center gap-12">
                    <label className="flex items-center gap-4 cursor-pointer group">
                       <input type="checkbox" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} className="w-8 h-8 rounded-2xl text-primary border-slate-200 dark:border-white/10 focus:ring-primary/20 transition-all bg-white dark:bg-slate-900 shadow-inner" />
                       <div>
                         <div className="text-sm font-black text-foreground group-hover:text-primary transition-colors">Universal Visibility</div>
                         <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Public Clinical Pipe</div>
                       </div>
                    </label>
                    <div className="flex items-center gap-6 glass-panel border-none bg-slate-50 dark:bg-white/5 px-8 py-4 rounded-[2rem] shadow-inner">
                       <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Sequence:</span>
                       <input type="number" value={formData.order} onChange={e => setFormData({...formData, order: parseInt(e.target.value)})} className="w-20 bg-transparent text-lg font-black text-primary outline-none border-none text-center" />
                    </div>
                  </div>

                  <button type="submit" className="btn-premium px-14 py-6 text-sm flex items-center gap-4 group">
                    {editingId ? 'Refine Protocol' : 'Launch Specialty'} <FaRocket className="group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>
             </div>
          </form>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((s) => (
          <div key={s._id} className="glass-panel group relative overflow-hidden transition-all duration-700 hover:-translate-y-4 border-none shadow-premium bg-white dark:bg-slate-900">
             {/* Dynamic Background */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-1000" />
             
             <div className="flex items-start justify-between mb-10 relative z-10">
                <div className="w-20 h-20 glass-panel border-primary/20 bg-slate-50 dark:bg-white/5 shadow-xl shadow-primary/5 rounded-[2rem] flex items-center justify-center text-4xl transition-all duration-700 group-hover:rotate-6 group-hover:scale-110">
                  {s.icon}
                </div>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                   <button onClick={() => startEdit(s)} className="w-12 h-12 glass-panel border-none bg-blue-500/10 text-blue-500 rounded-2xl hover:bg-blue-500 hover:text-white transition-all duration-300 flex items-center justify-center shadow-lg"><FaEdit /></button>
                   <button onClick={() => handleDelete(s._id)} className="w-12 h-12 glass-panel border-none bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all duration-300 flex items-center justify-center shadow-lg"><FaTrash /></button>
                </div>
             </div>
             
             <div className="relative z-10">
                <h3 className="text-2xl font-black text-foreground mb-4 tracking-tighter group-hover:text-primary transition-colors duration-500">{s.title}</h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed line-clamp-3 mb-10 group-hover:text-foreground transition-colors duration-500">{s.description}</p>
                
                <div className="pt-8 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                   <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] ${s.active ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-100 dark:bg-white/5 text-muted-foreground'}`}>
                    <span className={`w-2 h-2 rounded-full ${s.active ? 'bg-emerald-500 animate-pulse' : 'bg-muted-foreground'}`} />
                    {s.active ? 'Clinical Pipeline Live' : 'Protocol Suspended'}
                   </div>
                   <div className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] opacity-40 italic">
                    Node ID #{s.order}
                   </div>
                </div>
             </div>
          </div>
        ))}
        {!showForm && (
           <button onClick={() => setShowForm(true)} className="h-[360px] border-2 border-dashed border-slate-200 dark:border-white/10 rounded-[3rem] flex flex-col items-center justify-center gap-5 text-muted-foreground/30 hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all duration-700 group">
              <div className="w-16 h-16 rounded-[1.75rem] glass-panel border-none bg-slate-50 dark:bg-white/5 flex items-center justify-center text-muted-foreground transition-all duration-500 group-hover:scale-125 group-hover:bg-primary/10 group-hover:text-primary shadow-inner">
                 <FaPlus className="text-2xl" />
              </div>
              <div className="text-center">
                <span className="text-[11px] font-black uppercase tracking-[0.3em]">Register Specialty</span>
              </div>
           </button>
        )}
      </div>
    </div>
  )
}

