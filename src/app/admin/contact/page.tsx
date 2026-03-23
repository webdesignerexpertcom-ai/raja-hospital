'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'

export default function AdminContactPage() {
  const [data, setData] = useState<any>({
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    mapEmbed: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/admin/contact')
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
      const res = await fetch('/api/admin/contact', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) toast.success('Contact info updated')
      else toast.error('Save failed')
    } catch {
      toast.error('Error saving')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div className="max-w-4xl space-y-10 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold text-brand-dark">Contact Information</h1>
        <p className="text-sm text-gray-500 mt-1">Manage phone numbers, address, and Google Maps location details.</p>
      </div>

      <form onSubmit={handleSave} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
           <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                <input required value={data.phone} onChange={e => setData({...data, phone: e.target.value})} className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">WhatsApp Number</label>
                <input required value={data.whatsapp} onChange={e => setData({...data, whatsapp: e.target.value})} className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                <input required type="email" value={data.email} onChange={e => setData({...data, email: e.target.value})} className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all" />
              </div>
           </div>
           
           <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Hospital Address</label>
                <textarea rows={3} required value={data.address} onChange={e => setData({...data, address: e.target.value})} className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all resize-none"></textarea>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Google Maps Embed URL</label>
                <input value={data.mapEmbed} onChange={e => setData({...data, mapEmbed: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-gray-100 bg-gray-50 text-[10px]" placeholder="https://www.google.com/maps/embed?..." />
                <p className="text-[10px] text-gray-400 mt-1 italic leading-tight">Copy the 'src' value from the 'Embed a map' HTML on Google Maps.</p>
              </div>
           </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary w-full md:w-auto px-12">{saving ? 'Saving...' : '💾 Save Changes'}</button>
      </form>
    </div>
  )
}
