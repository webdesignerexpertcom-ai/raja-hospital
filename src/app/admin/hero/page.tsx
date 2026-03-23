'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import ImageUpload from '@/components/admin/ImageUpload'

export default function AdminHeroPage() {
  const [data, setData] = useState<any>({
    title: '',
    titleHighlight: '',
    subtitle: '',
    badge: '',
    cta1Text: 'Book Appointment',
    cta1Link: '#contact',
    cta2Text: 'Call Now',
    cta2Link: 'tel:+914012345678',
    bgImage: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/admin/hero')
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
      const res = await fetch('/api/admin/hero', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) toast.success('Hero section updated')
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-dark">Manage Hero Section</h1>
          <p className="text-sm text-gray-500 mt-1">Update the main headline, subtitle, and primary call-to-action buttons.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
           <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Main Title</label>
                <input 
                  type="text" required value={data.title}
                  onChange={e => setData({...data, title: e.target.value})}
                  className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Title Highlight (Teal)</label>
                <input 
                  type="text" required value={data.titleHighlight}
                  onChange={e => setData({...data, titleHighlight: e.target.value})}
                  className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Badge Text</label>
                <input 
                  type="text" value={data.badge}
                  onChange={e => setData({...data, badge: e.target.value})}
                  className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all"
                  placeholder="🚑 24/7 Emergency Care"
                />
              </div>
           </div>
           
           <div className="space-y-4">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Hero Image</label>
              <ImageUpload 
                value={data.bgImage} 
                onChange={(url) => setData({...data, bgImage: url})} 
              />
           </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Subtitle</label>
          <textarea 
            rows={3} required value={data.subtitle}
            onChange={e => setData({...data, subtitle: e.target.value})}
            className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all resize-none"
          ></textarea>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
           <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">CTA 1 Text</label>
              <input type="text" value={data.cta1Text} onChange={e => setData({...data, cta1Text: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-gray-100 text-sm" />
           </div>
           <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">CTA 1 Link</label>
              <input type="text" value={data.cta1Link} onChange={e => setData({...data, cta1Link: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-gray-100 text-sm" />
           </div>
           <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">CTA 2 Text</label>
              <input type="text" value={data.cta2Text} onChange={e => setData({...data, cta2Text: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-gray-100 text-sm" />
           </div>
           <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">CTA 2 Link</label>
              <input type="text" value={data.cta2Link} onChange={e => setData({...data, cta2Link: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-gray-100 text-sm" />
           </div>
        </div>

        <button 
          type="submit" 
          disabled={saving}
          className="btn-primary w-full justify-center md:w-auto px-12"
        >
          {saving ? 'Saving...' : '💾 Save Changes'}
        </button>
      </form>
    </div>
  )
}
