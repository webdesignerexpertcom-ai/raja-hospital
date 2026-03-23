'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import ImageUpload from '@/components/admin/ImageUpload'
import { FaPlus, FaTrash, FaHistory, FaSave, FaChartLine, FaShieldAlt, FaRocket, FaFingerprint } from 'react-icons/fa'

export default function AdminAboutPage() {
  const [data, setData] = useState<any>({
    heading: '',
    description: [''],
    promise: '',
    image: '',
    stats: [{ label: '', value: '' }]
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/admin/about')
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
      const res = await fetch('/api/admin/about', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) toast.success('Institutional Protocol Synchronized')
      else toast.error('Update Synchronization Denied')
    } catch {
      toast.error('Network Intelligence Failure')
    } finally {
      setSaving(false)
    }
  }

  const addStat = () => setData({...data, stats: [...data.stats, { label: '', value: '' }]})
  const removeStat = (i: number) => setData({...data, stats: data.stats.filter((_: any, idx: number) => idx !== i)})
  const updateStat = (i: number, field: string, val: string) => {
    const newStats = [...data.stats]
    newStats[i][field] = val
    setData({...data, stats: newStats})
  }

  const updateDesc = (i: number, val: string) => {
    const newDesc = [...data.description]
    newDesc[i] = val
    setData({...data, description: newDesc})
  }
  const addDesc = () => setData({...data, description: [...data.description, '']})

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="w-12 h-12 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-fade-up">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <div className="section-label">Institutional Core</div>
          <h1 className="text-5xl font-black tracking-tighter text-foreground mb-3">About <span className="text-primary italic font-serif">Raja Hospital.</span></h1>
          <p className="text-xl text-muted-foreground font-medium">Configure the elite clinical narrative and performance metrics of the institution.</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-premium px-12 py-5 flex items-center gap-3">
          <FaRocket className={`text-base transition-transform ${saving ? 'animate-bounce' : ''}`} /> 
          {saving ? 'Synchronizing...' : 'Push Updates'}
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-12">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            <div className="glass-panel p-10 lg:p-16 space-y-12 relative overflow-hidden border-none shadow-premium">
              <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] -mr-40 -mt-40 transition-transform group-hover:scale-110 duration-1000" />
              
              <div className="relative z-10 space-y-12">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-3xl shadow-lg animate-float">
                    <FaHistory />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-foreground tracking-tight">Clinical Narrative</h3>
                    <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-1.5 opacity-60">History & Excellence Protocol</div>
                  </div>
                </div>

                <div className="space-y-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Universal Heading</label>
                    <input 
                      type="text" required value={data.heading}
                      onChange={e => setData({...data, heading: e.target.value})}
                      className="input-stunning"
                      placeholder="e.g. Two Decades of Medical Integrity"
                    />
                  </div>
                  
                  <div className="space-y-6">
                    <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Institutional Storyboarding</label>
                    <div className="space-y-6">
                      {data.description.map((p: string, i: number) => (
                        <div key={i} className="relative group">
                          <textarea 
                            rows={4} value={p}
                            onChange={e => updateDesc(i, e.target.value)}
                            className="input-stunning resize-none py-6 transition-all duration-500 focus:shadow-primary/5"
                            placeholder="Articulate institutional milestones..."
                          />
                          {data.description.length > 1 && (
                            <button type="button" onClick={() => setData({...data, description: data.description.filter((_: any, idx: number) => idx !== i)})} className="absolute top-6 right-6 text-muted-foreground/30 hover:text-red-500 transition-all duration-300 transform group-hover:scale-110">
                              <FaTrash className="text-sm" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    <button type="button" onClick={addDesc} className="flex items-center gap-3 text-[11px] font-black text-primary px-8 py-4 rounded-[1.5rem] bg-primary/10 hover:bg-primary/20 transition-all duration-500 shadow-sm border border-primary/10">
                       <FaPlus /> APPEND CLINICAL PARAGRAPH
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-10 lg:p-16 relative overflow-hidden border-none shadow-premium">
               <div className="flex items-center gap-5 mb-14">
                  <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center text-3xl shadow-lg">
                    <FaChartLine />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-foreground tracking-tight">Clinical Metrics</h3>
                    <div className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mt-1.5 opacity-60">High-Performance Data Matrix</div>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                 {data.stats.map((s: any, i: number) => (
                   <div key={i} className="relative group p-10 rounded-[2.5rem] bg-slate-50/50 dark:bg-white/5 border-none shadow-inner hover:shadow-premium transition-all duration-700">
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.25em] ml-1">Metric Identity</label>
                          <input placeholder="e.g. Specialists" value={s.label} onChange={e => updateStat(i, 'label', e.target.value)} className="w-full bg-transparent p-0 text-sm font-black text-foreground border-none focus:ring-0 placeholder:text-muted-foreground/20" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.25em] ml-1">Clinical Value</label>
                          <input placeholder="e.g. 100+" value={s.value} onChange={e => updateStat(i, 'value', e.target.value)} className="w-full bg-transparent p-0 text-4xl font-black text-foreground tracking-tighter border-none focus:ring-0 placeholder:text-muted-foreground/20 italic" />
                        </div>
                      </div>
                      <button type="button" onClick={() => removeStat(i)} className="absolute top-6 right-6 w-10 h-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110">
                        <FaTrash className="text-xs" />
                      </button>
                   </div>
                 ))}
                 <button type="button" onClick={addStat} className="h-44 border-2 border-dashed border-slate-200 dark:border-white/10 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 text-muted-foreground/40 hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all duration-700 group">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-white/5 flex items-center justify-center text-muted-foreground transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/10 group-hover:text-primary border border-transparent group-hover:border-primary/20">
                       <FaPlus className="text-xl" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Register New Metric</span>
                 </button>
               </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-12">
            <div className="glass-panel p-10 border-none shadow-premium relative overflow-hidden group">
              <h3 className="text-2xl font-black text-foreground tracking-tighter mb-10 flex items-center gap-4">
                 <FaFingerprint className="text-primary text-xl" /> Visual ID
              </h3>
              <div className="relative">
                 <ImageUpload 
                   value={data.image} 
                   onChange={(url) => setData({...data, image: url})} 
                 />
                 <div className="mt-8 p-6 rounded-[2rem] bg-slate-50 dark:bg-white/5 border border-transparent hover:border-primary/10 transition-all duration-500">
                    <div className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.25em] mb-3">Sync Protocol</div>
                    <div className="flex items-center gap-3">
                       <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse ring-4 ring-emerald-500/10" />
                       <span className="text-xs font-black text-foreground">Pipeline Secured</span>
                    </div>
                 </div>
              </div>
            </div>

            <div className="glass-panel p-10 bg-primary/5 border-none shadow-premium relative overflow-hidden group">
               <FaShieldAlt className="absolute -bottom-10 -right-10 text-[10rem] text-primary/10 rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
               <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center text-2xl shadow-xl shadow-primary/20 mb-8 animate-float">
                 <FaPlus />
               </div>
               <h4 className="text-2xl font-black tracking-tight text-foreground mb-4">Clinical Promise</h4>
               <p className="text-xs text-muted-foreground font-medium mb-10 leading-relaxed italic">The executive promise that validates the institutional integrity across all communication channels.</p>
               <input 
                 type="text" required value={data.promise}
                 onChange={e => setData({...data, promise: e.target.value})}
                 className="w-full bg-white dark:bg-slate-900 border-none rounded-2xl px-6 py-5 text-sm font-black text-foreground shadow-lg focus:ring-2 ring-primary/20 transition-all outline-none"
                 placeholder="Healthcare with Integrity."
               />
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
