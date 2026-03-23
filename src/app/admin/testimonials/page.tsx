'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { FaPlus, FaTrash, FaStar, FaTimes } from 'react-icons/fa'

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
        toast.success('Review added')
        setShowForm(false)
        setFormData({ name: '', role: 'Patient', review: '', rating: 5, active: true })
        fetchTestimonials()
      }
    } catch {
      toast.error('Failed to add')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return
    try {
      const res = await fetch(`/api/admin/testimonials/${id}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Deleted')
        fetchTestimonials()
      }
    } catch {
      toast.error('Delete failed')
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div className="space-y-10 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-dark">Patient Testimonials</h1>
          <p className="text-sm text-gray-500 mt-1">Manage the reviews and feedback shown in the website carousel.</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-primary py-2.5">
            <FaPlus className="mr-2" /> Add Review
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border border-brand-teal/20 space-y-6 relative animate-fade-up">
           <button onClick={() => setShowForm(false)} className="absolute top-6 right-6 text-gray-400 hover:text-brand-red"><FaTimes /></button>
           <h3 className="text-xl font-bold text-brand-blue mb-4">Add New Review</h3>
           
           <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Patient Name</label>
                <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Role / Location</label>
                <input value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all" placeholder="e.g. Hyderabad Patient" />
              </div>
           </div>

           <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Review Text</label>
              <textarea rows={3} required value={formData.review} onChange={e => setFormData({...formData, review: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all resize-none" />
           </div>

           <div className="flex items-center gap-8">
              <div className="space-y-1">
                 <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 block mb-2">Star Rating</label>
                 <div className="flex gap-2">
                    {[1,2,3,4,5].map(v => (
                      <button key={v} type="button" onClick={() => setFormData({...formData, rating: v})} className={`text-2xl transition-all ${formData.rating >= v ? 'text-yellow-400 scale-110' : 'text-gray-200 hover:text-yellow-200'}`}><FaStar /></button>
                    ))}
                 </div>
              </div>
              <div className="flex items-center gap-2 pt-6">
                 <input type="checkbox" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} className="w-5 h-5 rounded text-brand-teal" />
                 <span className="text-sm font-bold text-gray-600">Active</span>
              </div>
           </div>

           <button type="submit" className="btn-primary w-full md:w-auto px-10">
              Publish Review
           </button>
        </form>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {testimonials.map((t) => (
          <div key={t._id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative group">
             <button onClick={() => handleDelete(t._id)} className="absolute top-4 right-4 p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 opacity-0 group-hover:opacity-100 transition-opacity"><FaTrash /></button>
             <div className="text-yellow-400 flex gap-1 mb-4">
                {'★'.repeat(t.rating)}{'☆'.repeat(5-t.rating)}
             </div>
             <p className="text-gray-600 italic text-sm mb-6 leading-relaxed">"{t.review}"</p>
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-blue/10 text-brand-blue rounded-full flex items-center justify-center font-bold">{t.name.charAt(0)}</div>
                <div>
                   <div className="text-sm font-bold text-brand-dark">{t.name}</div>
                   <div className="text-[10px] text-gray-400 uppercase tracking-widest">{t.role}</div>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  )
}
