'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import ImageUpload from '@/components/admin/ImageUpload'
import { FaPlus, FaTrash } from 'react-icons/fa'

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
      if (res.ok) toast.success('About section updated')
      else toast.error('Save failed')
    } catch {
      toast.error('Error saving')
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

  if (loading) return <div>Loading...</div>

  return (
    <div className="max-w-4xl space-y-10 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold text-brand-dark">Manage About Section</h1>
        <p className="text-sm text-gray-500 mt-1">Configure hospital history, values, and key statistics.</p>
      </div>

      <form onSubmit={handleSave} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
           <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Main Heading</label>
                <input 
                  type="text" required value={data.heading}
                  onChange={e => setData({...data, heading: e.target.value})}
                  className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Description Paragraphs</label>
                {data.description.map((p: string, i: number) => (
                  <textarea 
                    key={i} rows={2} value={p}
                    onChange={e => updateDesc(i, e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-100 bg-gray-50 text-sm"
                  />
                ))}
                <button type="button" onClick={addDesc} className="text-brand-teal text-xs font-bold flex items-center gap-1">
                   <FaPlus /> Add Paragraph
                </button>
              </div>
           </div>
           
           <div className="space-y-4">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Feature Image</label>
              <ImageUpload 
                value={data.image} 
                onChange={(url) => setData({...data, image: url})} 
              />
           </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Our Promise / Quote</label>
          <input 
            type="text" required value={data.promise}
            onChange={e => setData({...data, promise: e.target.value})}
            className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-teal outline-none transition-all"
            placeholder="We promise to deliver care with compassion..."
          />
        </div>

        <div className="space-y-4">
           <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Key Statistics</label>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {data.stats.map((s: any, i: number) => (
               <div key={i} className="flex gap-2 p-4 bg-gray-50 rounded-xl relative">
                  <input placeholder="Label (e.g. Specialists)" value={s.label} onChange={e => updateStat(i, 'label', e.target.value)} className="w-1/2 p-2 rounded-lg border-none" />
                  <input placeholder="Value (e.g. 100+)" value={s.value} onChange={e => updateStat(i, 'value', e.target.value)} className="w-1/2 p-2 rounded-lg border-none font-bold" />
                  <button type="button" onClick={() => removeStat(i)} className="absolute -top-2 -right-2 bg-red-100 text-red-600 p-1 rounded-full text-[10px]"><FaTrash /></button>
               </div>
             ))}
             <button type="button" onClick={addStat} className="border-2 border-dashed border-gray-100 rounded-xl flex items-center justify-center p-4 text-gray-400 hover:border-brand-teal hover:text-brand-teal transition-all">
                <FaPlus className="mr-2" /> Add Statistic
             </button>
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
