'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import ImageUpload from '@/components/admin/ImageUpload'
import { FaTrash, FaImage } from 'react-icons/fa'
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
    if (!newImage.url) return toast.error('Upload an image first')
    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newImage),
      })
      if (res.ok) {
        toast.success('Added to gallery')
        setNewImage({ url: '', caption: '', order: 0 })
        fetchImages()
      }
    } catch {
      toast.error('Failed to add')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Remove this image?')) return
    try {
      const res = await fetch(`/api/admin/gallery/${id}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Removed')
        fetchImages()
      }
    } catch {
      toast.error('Deletion failed')
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div className="space-y-10 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold text-brand-dark">Hospital Gallery</h1>
        <p className="text-sm text-gray-500 mt-1">Manage the photo gallery. Upload images of equipment, rooms, and care.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-start">
         <div className="w-full md:w-1/3">
            <ImageUpload value={newImage.url} onChange={(url) => setNewImage({...newImage, url})} />
         </div>
         <div className="flex-1 space-y-4 w-full">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Image Caption</label>
              <input value={newImage.caption} onChange={e => setNewImage({...newImage, caption: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all" placeholder="e.g. Modern MRI Suite" />
            </div>
            <div className="flex items-end justify-between gap-6">
               <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Sort Order</label>
                  <input type="number" value={newImage.order} onChange={e => setNewImage({...newImage, order: parseInt(e.target.value)})} className="w-24 px-4 py-2 rounded-xl border border-gray-100" />
               </div>
               <button onClick={handleAdd} className="btn-primary flex-1 justify-center py-3">Add to Gallery</button>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((img) => (
          <div key={img._id} className="group relative aspect-square bg-gray-100 rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
             {img.url ? (
               <Image src={img.url} alt={img.caption} fill className="object-cover group-hover:scale-105 transition-all duration-500" />
             ) : (
               <div className="w-full h-full flex items-center justify-center text-4xl"><FaImage className="text-gray-200" /></div>
             )}
             <div className="absolute inset-x-0 bottom-0 bg-brand-dark/80 backdrop-blur-md p-3 text-white text-[10px] font-bold uppercase translate-y-full group-hover:translate-y-0 transition-transform flex items-center justify-between">
                <span className="truncate mr-2">{img.caption || 'No Caption'}</span>
                <button onClick={() => handleDelete(img._id)} className="text-brand-red p-1 hover:bg-white/10 rounded"><FaTrash /></button>
             </div>
          </div>
        ))}
        {images.length === 0 && <div className="col-span-full py-20 text-center text-gray-400 italic">No images in gallery. Upload one above.</div>}
      </div>
    </div>
  )
}
