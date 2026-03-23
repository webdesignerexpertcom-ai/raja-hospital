'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { FaGlobe, FaSearch, FaCode, FaSave, FaChartBar, FaShieldAlt, FaRocket, FaFingerprint, FaCheckCircle } from 'react-icons/fa'

const pages = [
  { id: 'home', name: 'Global Index' },
  { id: 'about', name: 'Identity' },
  { id: 'services', name: 'Clinical' },
  { id: 'contact', name: 'Gateway' },
]

export default function AdminSeoPage() {
  const [currentPage, setCurrentPage] = useState('home')
  const [data, setData] = useState({ title: '', description: '', keywords: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const fetchSeo = async (page: string) => {
    setLoading(true)
    const res = await fetch(`/api/admin/seo?page=${page}`)
    const d = await res.json()
    setData({
      title: d.title || '',
      description: d.description || '',
      keywords: d.keywords || ''
    })
    setLoading(false)
  }

  useEffect(() => { fetchSeo(currentPage) }, [currentPage])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch('/api/admin/seo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page: currentPage, ...data }),
      })
      if (res.ok) toast.success(`Metadata Synchronized: ${currentPage.toUpperCase()}`)
      else toast.error('Strategic Synchronization Failure')
    } catch {
      toast.error('Network Protocol Violation')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-fade-up">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <div className="section-label">Digital Presence</div>
          <h1 className="text-5xl font-black tracking-tighter text-foreground mb-3">Strategic <span className="text-primary italic font-serif">Indexing.</span></h1>
          <p className="text-xl text-muted-foreground font-medium">Optimize the Raja Hospital digital footprint for elite search engine resonance and authority.</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-premium px-12 py-5 flex items-center gap-4 group">
          <FaSave className={`text-sm ${saving ? 'animate-pulse' : 'group-hover:scale-110 transition-transform'}`} /> 
          {saving ? 'Synchronizing...' : 'Commit Metadata'}
        </button>
      </div>

      <div className="glass-panel p-2 flex bg-white/40 dark:bg-white/5 backdrop-blur-3xl border-none shadow-premium w-fit rounded-[2rem]">
        {pages.map(p => (
          <button 
            key={p.id} 
            onClick={() => setCurrentPage(p.id)}
            className={`px-10 py-5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-700 ${currentPage === p.id ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-105' : 'text-muted-foreground hover:text-foreground'}`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <form onSubmit={handleSave} className="glass-panel p-10 lg:p-20 space-y-16 relative overflow-hidden border-none shadow-premium bg-white dark:bg-slate-900 rounded-[3rem]">
        {loading && <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl z-20 flex items-center justify-center transition-opacity duration-700">
            <div className="w-12 h-12 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
        </div>}
        
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-64" />
        
        <div className="relative z-10 grid lg:grid-cols-2 gap-20">
          <div className="space-y-14">
            <div className="flex items-center gap-5">
               <div className="w-14 h-14 rounded-[2rem] bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-3xl shadow-lg border border-emerald-500/20 animate-float">
                 <FaChartBar />
               </div>
               <div>
                 <h3 className="text-3xl font-black text-foreground tracking-tight">Active Meta Strategy</h3>
                 <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-1.5 opacity-60">Global Resonance Configuration</div>
               </div>
            </div>

            <div className="space-y-10">
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1 flex items-center gap-3">
                    <FaGlobe className="text-primary/40" /> Browser Narrative (Title Tag)
                 </label>
                 <input required value={data.title} onChange={e => setData({...data, title: e.target.value})} className="input-stunning" placeholder="e.g. Raja Hospital | Advanced Clinical Excellence" />
                 <div className="flex items-center justify-between px-2">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest opacity-40 italic">Optimization Index: 50-60 CHR</p>
                    <p className={`text-[10px] font-black px-3 py-1 rounded-lg ${data.title.length > 60 ? 'bg-red-500/10 text-red-500' : 'bg-emerald-500/10 text-emerald-500'}`}>{data.title.length} CHR</p>
                 </div>
              </div>

              <div className="space-y-4">
                 <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1 flex items-center gap-3">
                    <FaSearch className="text-primary/40" /> Global Descriptor (Meta Description)
                 </label>
                 <textarea rows={6} required value={data.description} onChange={e => setData({...data, description: e.target.value})} className="input-stunning resize-none py-6 h-[200px]" placeholder="Document high-impact clinical value proposition..."></textarea>
                 <div className="flex items-center justify-between px-2">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest opacity-40 italic">Optimization Index: 120-160 CHR</p>
                    <p className={`text-[10px] font-black px-3 py-1 rounded-lg ${data.description.length > 160 ? 'bg-red-500/10 text-red-500' : 'bg-emerald-500/10 text-emerald-500'}`}>{data.description.length} CHR</p>
                 </div>
              </div>
            </div>
          </div>

          <div className="space-y-14">
            <div className="p-10 rounded-[2.5rem] bg-slate-50 dark:bg-white/5 border-none shadow-inner relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-16 -mt-16 group-hover:scale-150 duration-700" />
               <div className="flex items-center gap-5 mb-8 relative z-10">
                 <div className="w-12 h-12 rounded-[1.25rem] bg-white dark:bg-slate-900 shadow-xl flex items-center justify-center text-primary border border-slate-100 dark:border-white/5">
                   <FaCode />
                 </div>
                 <h4 className="text-lg font-black text-foreground tracking-tight uppercase tracking-[0.1em]">Clinical Keywords</h4>
               </div>
               <p className="text-[10px] text-muted-foreground font-black mb-6 leading-relaxed uppercase tracking-[0.2em] opacity-60">Register comma-separated keywords to authorize clinical resonance.</p>
               <textarea rows={5} value={data.keywords} onChange={e => setData({...data, keywords: e.target.value})} className="w-full bg-white dark:bg-slate-900/50 border border-slate-100 dark:border-white/10 rounded-[2rem] p-6 text-sm font-medium text-foreground outline-none focus:border-primary/30 transition-all resize-none shadow-sm" placeholder="e.g. cardiac, emergency, neuro, hyderabad..." />
            </div>

            <div className="p-10 rounded-[2.5rem] bg-primary/[0.03] border border-primary/5 relative">
                <h4 className="text-lg font-black text-foreground tracking-tighter uppercase mb-6 flex items-center gap-3">
                   <FaShieldAlt className="text-primary/40" /> Optimization Protocol
                </h4>
                <ul className="space-y-5">
                   {['Incorporate high-intent clinical terminology.', 'Keep descriptors under the 160 character limit.', 'Maintain high-authority institutional voice.'].map((tip, i) => (
                     <li key={i} className="flex items-start gap-4 text-sm font-medium text-muted-foreground group">
                        <FaCheckCircle className="text-emerald-500 mt-1 flex-shrink-0 transition-transform group-hover:scale-125" />
                        <span className="group-hover:text-foreground transition-colors">{tip}</span>
                     </li>
                   ))}
                </ul>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

