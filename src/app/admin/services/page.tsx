'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { FaPlus, FaTrash, FaEdit, FaTimes } from 'react-icons/fa'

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
        toast.success(editingId ? 'Service updated' : 'Service added')
        setShowForm(false)
        setEditingId(null)
        setFormData({ title: '', description: '', icon: '🩺', order: 0, active: true })
        fetchServices()
      }
    } catch {
      toast.error('Operation failed')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return
    try {
      const res = await fetch(`/api/admin/services/${id}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Deleted')
        fetchServices()
      }
    } catch {
      toast.error('Delete failed')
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

  if (loading) return <div>Loading...</div>

  return (
    <div className="space-y-10 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-dark">Manage Services</h1>
          <p className="text-sm text-gray-500 mt-1">Add, update, or remove medical specialties shown on the site.</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-primary py-2.5">
            <FaPlus className="mr-2" /> Add Service
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border border-brand-teal/20 space-y-6 relative animate-fade-up">
           <button onClick={() => setShowForm(false)} className="absolute top-6 right-6 text-gray-400 hover:text-brand-red"><FaTimes /></button>
           <h3 className="text-xl font-bold text-brand-blue mb-4">{editingId ? 'Edit Service' : 'Add New Service'}</h3>
           
           <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Service Title</label>
                <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Icon (Emoji or SVG path)</label>
                <input required value={formData.icon} onChange={e => setFormData({...formData, icon: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all" />
              </div>
           </div>

           <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Short Description</label>
              <textarea rows={3} required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all resize-none" />
           </div>

           <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                 <input type="checkbox" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} className="w-5 h-5 rounded text-brand-teal" />
                 <span className="text-sm font-bold text-gray-600">Visible on Website</span>
              </div>
              <div className="flex items-center gap-3">
                 <span className="text-sm font-bold text-gray-600">Sort Order:</span>
                 <input type="number" value={formData.order} onChange={e => setFormData({...formData, order: parseInt(e.target.value)})} className="w-20 px-3 py-1 rounded-lg border border-gray-200" />
              </div>
           </div>

           <button type="submit" className="btn-primary w-full md:w-auto px-10">
              {editingId ? 'Update Service' : 'Add Service'}
           </button>
        </form>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s._id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col group">
             <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-brand-bg rounded-xl flex items-center justify-center text-2xl">{s.icon}</div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button onClick={() => startEdit(s)} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"><FaEdit /></button>
                   <button onClick={() => handleDelete(s._id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"><FaTrash /></button>
                </div>
             </div>
             <h3 className="font-bold text-brand-dark mb-2">{s.title}</h3>
             <p className="text-sm text-gray-500 line-clamp-2 mb-4">{s.description}</p>
             <div className="mt-auto flex items-center justify-between text-[10px] uppercase font-bold tracking-widest pt-4 border-t border-gray-50">
                <span className={s.active ? 'text-green-500' : 'text-gray-400'}>{s.active ? 'Active' : 'Hidden'}</span>
                <span className="text-gray-400">Order: {s.order}</span>
             </div>
          </div>
        ))}
      </div>
    </div>
  )
}
