'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { FaGlobe, FaSearch, FaCode } from 'react-icons/fa'

const pages = [
  { id: 'home', name: 'Home Page' },
  { id: 'about', name: 'About Page' },
  { id: 'services', name: 'Services Page' },
  { id: 'contact', name: 'Contact Page' },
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
      if (res.ok) toast.success(`SEO for ${currentPage} updated`)
      else toast.error('Save failed')
    } catch {
      toast.error('Error saving')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-4xl space-y-10 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-dark">SEO Manager</h1>
          <p className="text-sm text-gray-500 mt-1">Configure meta tags for better search engine visibility (Google, Bing).</p>
        </div>
      </div>

      <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm w-fit">
        {pages.map(p => (
          <button 
            key={p.id} 
            onClick={() => setCurrentPage(p.id)}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${currentPage === p.id ? 'bg-brand-blue text-white shadow-md' : 'text-gray-400 hover:text-brand-dark'}`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <form onSubmit={handleSave} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 space-y-8 relative">
        {loading && <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-10 flex items-center justify-center">Loading...</div>}
        
        <div className="space-y-6">
          <div className="space-y-1">
             <label className="text-xs font-bold text-brand-blue uppercase tracking-widest ml-1 flex items-center gap-2">
                <FaGlobe className="text-brand-teal" /> Page Browser Title (Meta Title)
             </label>
             <input required value={data.title} onChange={e => setData({...data, title: e.target.value})} className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all font-medium" />
             <p className="text-[10px] text-gray-400 ml-1">Optimal length: 50-60 characters. Current: {data.title.length}</p>
          </div>

          <div className="space-y-1">
             <label className="text-xs font-bold text-brand-blue uppercase tracking-widest ml-1 flex items-center gap-2">
                <FaSearch className="text-brand-teal" /> Meta Description
             </label>
             <textarea rows={3} required value={data.description} onChange={e => setData({...data, description: e.target.value})} className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all resize-none"></textarea>
             <p className="text-[10px] text-gray-400 ml-1">Optimal length: 120-160 characters. Current: {data.description.length}</p>
          </div>

          <div className="space-y-1">
             <label className="text-xs font-bold text-brand-blue uppercase tracking-widest ml-1 flex items-center gap-2">
                <FaCode className="text-brand-teal" /> Keywords (Comma separated)
             </label>
             <input value={data.keywords} onChange={e => setData({...data, keywords: e.target.value})} className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all" placeholder="hospital, healthcare, hyderabad" />
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary w-full md:w-auto px-12">{saving ? 'Saving...' : '💾 Save SEO Settings'}</button>
      </form>
    </div>
  )
}
