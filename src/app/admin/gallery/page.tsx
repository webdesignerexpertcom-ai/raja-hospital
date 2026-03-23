'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import ImageUpload from '@/components/admin/ImageUpload'
import { FaTrash, FaImage, FaCloudUploadAlt, FaEye, FaPlus, FaShieldAlt, FaRocket, FaFingerprint } from 'react-icons/fa'
import Image from 'next/image'

export default function AdminGalleryPage() {
  const [images, setImages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [newImage, setNewImage] = useState({ url: '', caption: '', order: 0 })

  const fetchImages = async () => {
    const res = await fetch('/api/admin/gallery')
    const data = await res.json()
    setImages(data)
    setLoading(false)
  }

  useEffect(() => { fetchImages() }, [])

  const handleAdd = async () => {
    if (!newImage.url) return toast.error('Medical asset not detected in pipeline')
    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newImage),
      })
      if (res.ok) {
        toast.success('Visual Asset Synchronized')
        setNewImage({ url: '', caption: '', order: 0 })
        fetchImages()
      }
    } catch {
      toast.error('Asset Synchronization Failure')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Authorize archival of this clinical asset?')) return
    try {
      const res = await fetch(`/api/admin/gallery/${id}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Asset Archival Complete')
        fetchImages()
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
          <div className="section-label">Documentation Protocol</div>
          <h1 className="text-5xl font-black tracking-tighter text-foreground mb-3">Visual <span className="text-primary italic font-serif">Library.</span></h1>
          <p className="text-xl text-muted-foreground font-medium">Manage high-resolution clinical documentation of hospital infrastructure and advanced technology.</p>
        </div>
      </div>

      <div className="glass-panel p-10 lg:p-16 relative overflow-hidden border-none shadow-premium bg-white dark:bg-slate-900">
         <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] -mr-40 -mt-40 transition-transform group-hover:scale-110 duration-1000" />
         
         <div className="flex flex-col lg:flex-row gap-16 items-center relative z-10">
            <div className="w-full lg:w-2/5 group">
               <div className="relative rounded-[2.5rem] overflow-hidden border-2 border-dashed border-slate-200 dark:border-white/10 group-hover:border-primary/40 transition-all duration-700 bg-slate-50 dark:bg-white/5 shadow-inner">
                  <ImageUpload value={newImage.url} onChange={(url) => setNewImage({...newImage, url})} />
               </div>
            </div>
            <div className="flex-1 space-y-12 w-full">
               <div className="space-y-8">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-3xl shadow-lg animate-float">
                      <FaPlus />
                    </div>
                    <div>
                      <h3 className="text-3xl font-black text-foreground tracking-tight">Register Asset</h3>
                      <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-1.5 opacity-60">Visual Database Append Operation</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Asset Metadata (Caption)</label>
                    <input value={newImage.caption} onChange={e => setNewImage({...newImage, caption: e.target.value})} className="input-stunning" placeholder="e.g. Advanced Diagnostic Nexus 01" />
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row items-center justify-between gap-10 pt-10 border-t border-slate-100 dark:border-white/5">
                  <div className="flex items-center gap-8 glass-panel border-none bg-slate-50 dark:bg-white/5 px-8 py-4 rounded-[2rem] shadow-inner w-full sm:w-auto">
                     <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Sequence:</span>
                     <input type="number" value={newImage.order} onChange={e => setNewImage({...newImage, order: parseInt(e.target.value)})} className="w-20 bg-transparent text-lg font-black text-primary outline-none border-none text-center" />
                  </div>
                  <button onClick={handleAdd} className="btn-premium px-12 py-5 flex items-center gap-4 w-full sm:w-auto group">
                    <FaCloudUploadAlt className="text-xl group-hover:scale-110 transition-transform" /> 
                    Synchronize Asset <FaRocket className="opacity-40 group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {images.map((img) => (
          <div key={img._id} className="group relative aspect-square glass-panel p-3 border-none shadow-premium bg-white dark:bg-slate-900 transition-all duration-700 hover:-translate-y-4">
             <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-slate-100 dark:bg-white/5 shadow-inner">
               {img.url ? (
                 <Image src={img.url} alt={img.caption} fill className="object-cover transition-all duration-1000 group-hover:scale-110" />
               ) : (
                 <div className="w-full h-full flex items-center justify-center text-5xl"><FaImage className="text-muted-foreground/20" /></div>
               )}
               
               {/* Overlay controls */}
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-8">
                  <div className="flex items-center justify-between gap-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-2 drop-shadow-sm">Node ID #{img.order}</div>
                      <div className="text-sm font-black text-white truncate drop-shadow-lg tracking-tight">{img.caption || 'Institutional Asset'}</div>
                    </div>
                    <button onClick={() => handleDelete(img._id)} className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl text-white border border-white/20 hover:bg-red-500 hover:border-red-500 transition-all duration-500 flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 italic">
                      <FaTrash className="text-sm" />
                    </button>
                  </div>
               </div>
               
               {/* Order badge always visible */}
               <div className="absolute top-6 left-6 w-10 h-10 rounded-xl bg-white dark:bg-slate-900 shadow-xl border border-slate-100 dark:border-white/5 flex items-center justify-center text-[10px] font-black text-foreground group-hover:opacity-0 transition-opacity duration-500 z-10">
                 {img.order}
               </div>
             </div>
          </div>
        ))}
        {images.length === 0 && (
          <div className="col-span-full py-40 text-center glass-panel border-none shadow-premium bg-slate-50/50 dark:bg-white/5">
             <div className="w-24 h-24 bg-white dark:bg-slate-900 shadow-xl rounded-[2.5rem] flex items-center justify-center text-4xl mx-auto mb-8 text-muted-foreground/20 border border-slate-100 dark:border-white/5 animate-float">
                <FaImage />
             </div>
             <h3 className="text-2xl font-black text-foreground mb-3 tracking-tighter italic">Library Empty</h3>
             <p className="text-muted-foreground font-medium text-lg">No clinical documentation has been authorized for visual synchronization yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}

