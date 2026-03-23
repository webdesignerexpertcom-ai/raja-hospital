'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { FaTrash, FaCheck, FaClock, FaEnvelopeOpenText, FaUserMd, FaPhoneAlt, FaEnvelope, FaShieldAlt, FaRocket, FaFingerprint } from 'react-icons/fa'
import ConfirmModal from '@/components/admin/ConfirmModal'

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const fetchEnquiries = async () => {
    const res = await fetch('/api/admin/enquiries')
    const data = await res.json()
    setEnquiries(data)
    setLoading(false)
  }

  useEffect(() => { fetchEnquiries() }, [])

  const updateStatus = async (id: string, status: string) => {
    try {
      const res = await fetch('/api/admin/enquiries', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      })
      if (res.ok) {
        toast.success(`Protocol Updated: ${status.toUpperCase()}`)
        fetchEnquiries()
      }
    } catch {
      toast.error('Clinical OS Synchronization Failure')
    }
  }

  const handleDelete = async () => {
    if (!deleteId) return
    try {
      const res = await fetch(`/api/admin/enquiries?id=${deleteId}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Lead Purged from Pipeline')
        fetchEnquiries()
      }
    } catch {
      toast.error('Erasure Operation Failed')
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
          <div className="section-label">Communication Intelligence</div>
          <h1 className="text-5xl font-black tracking-tighter text-foreground mb-3">Patient <span className="text-primary italic font-serif">Enquiries.</span></h1>
          <p className="text-xl text-muted-foreground font-medium">Coordinate the elite clinical lead pipeline and incoming medical consultation requests.</p>
        </div>
      </div>

      <div className="glass-panel overflow-hidden border-none shadow-premium relative bg-white dark:bg-slate-900 rounded-[3rem]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-64" />
        
        <div className="overflow-x-auto relative z-10">
          <table className="w-full text-left border-collapse">
             <thead>
               <tr className="bg-slate-50/50 dark:bg-white/5 border-b border-slate-100 dark:border-white/5 transition-colors">
                 <th className="px-10 py-8 text-[10px] font-black text-primary uppercase tracking-[0.3em] opacity-60">Timestamp</th>
                 <th className="px-10 py-8 text-[10px] font-black text-primary uppercase tracking-[0.3em] opacity-60">Patient Identity</th>
                 <th className="px-10 py-8 text-[10px] font-black text-primary uppercase tracking-[0.3em] opacity-60">Clinical Data</th>
                 <th className="px-10 py-8 text-[10px] font-black text-primary uppercase tracking-[0.3em] opacity-60 text-center">Protocol Status</th>
                 <th className="px-10 py-8 text-[10px] font-black text-primary uppercase tracking-[0.3em] opacity-60 text-right">Coordination</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {enquiries.map((e) => (
                  <tr key={e._id} className="hover:bg-primary/[0.02] transition-all group duration-500">
                    <td className="px-10 py-8">
                      <div className="text-[10px] font-black text-muted-foreground bg-slate-100/50 dark:bg-white/5 inline-block px-4 py-2 rounded-xl border border-transparent group-hover:border-primary/10 transition-all">
                         {new Date(e.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-6">
                         <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-xl font-black shadow-lg shadow-primary/5 border border-primary/20 transition-all group-hover:rotate-6 group-hover:scale-110 duration-500">
                           {e.name.charAt(0)}
                         </div>
                         <div>
                           <div className="text-lg font-black text-foreground tracking-tighter leading-none mb-2 group-hover:text-primary transition-colors duration-500">{e.name}</div>
                           <div className="flex items-center gap-3 text-xs font-black text-muted-foreground opacity-60 italic">
                              <FaPhoneAlt className="text-[10px] text-primary" /> {e.phone}
                           </div>
                         </div>
                      </div>
                    </td>
                    <td className="px-10 py-8 max-w-sm">
                      <div className="flex flex-col gap-3">
                         <div className="flex items-center gap-2">
                           <div className="px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-500 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
                             <FaUserMd className="text-xs" /> {e.service || 'Advanced Consultation'}
                           </div>
                         </div>
                         <p className="text-sm text-foreground font-medium line-clamp-2 leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity duration-500" title={e.message}>
                           {e.message}
                         </p>
                      </div>
                    </td>
                    <td className="px-10 py-8 text-center">
                       <div className={`mx-auto px-6 py-2.5 rounded-[1.25rem] text-[10px] font-black uppercase tracking-[0.25em] transition-all duration-700 ${
                         e.status === 'new' 
                         ? 'bg-orange-500/10 text-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.1)] group-hover:shadow-[0_0_30px_rgba(249,115,22,0.2)]' 
                         : 'bg-emerald-500/10 text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.1)] group-hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]'
                       }`}>
                         <span className="flex items-center justify-center gap-2">
                           <span className={`w-1.5 h-1.5 rounded-full ${e.status === 'new' ? 'bg-orange-500 animate-pulse' : 'bg-emerald-500'}`} />
                           {e.status}
                         </span>
                       </div>
                    </td>
                    <td className="px-10 py-8 text-right">
                      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                         {e.status === 'new' ? (
                           <button onClick={() => updateStatus(e._id, 'resolved')} className="w-12 h-12 glass-panel border-none bg-emerald-500/10 text-emerald-500 rounded-2xl hover:bg-emerald-500 hover:text-white transition-all duration-300 flex items-center justify-center shadow-lg" title="Resolve Protocol"><FaCheck /></button>
                         ) : (
                           <button onClick={() => updateStatus(e._id, 'new')} className="w-12 h-12 glass-panel border-none bg-slate-500/10 text-muted-foreground rounded-2xl hover:bg-slate-800 hover:text-white transition-all duration-300 flex items-center justify-center shadow-lg" title="Reactivate Lead"><FaClock /></button>
                         )}
                         <button onClick={() => setDeleteId(e._id)} className="w-12 h-12 glass-panel border-none bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all duration-300 flex items-center justify-center shadow-lg" title="Purge Record"><FaTrash /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {enquiries.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-10 py-40 text-center">
                       <div className="w-24 h-24 bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/5 rounded-[2.5rem] flex items-center justify-center text-4xl mx-auto mb-8 text-muted-foreground/20 shadow-xl animate-float">
                         <FaEnvelopeOpenText />
                       </div>
                       <h3 className="text-2xl font-black text-foreground mb-3 tracking-tighter">Coordination Channel Clear</h3>
                       <p className="text-muted-foreground font-medium text-lg">No pending clinical leads have been detected in the system registry.</p>
                    </td>
                  </tr>
                )}
             </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal 
        isOpen={!!deleteId} 
        onClose={() => setDeleteId(null)} 
        onConfirm={handleDelete}
        title="Protocol: Identity Erasure"
        message="This action will permanently purge the clinical lead from the institution's secure intelligence pipeline. This operation is authoritative and irreversible."
      />
    </div>
  )
}

