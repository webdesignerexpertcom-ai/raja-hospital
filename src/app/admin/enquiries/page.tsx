'use client'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { FaTrash, FaCheck, FaClock, FaEnvelopeOpenText } from 'react-icons/fa'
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
        toast.success(`Marked as ${status}`)
        fetchEnquiries()
      }
    } catch {
      toast.error('Failed to update')
    }
  }

  const handleDelete = async () => {
    if (!deleteId) return
    try {
      const res = await fetch(`/api/admin/enquiries?id=${deleteId}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Enquiry deleted')
        fetchEnquiries()
      }
    } catch {
      toast.error('Delete failed')
    }
  }

  if (loading) return <div>Loading enquiries...</div>

  return (
    <div className="space-y-10 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold text-brand-dark">Patient Enquiries</h1>
        <p className="text-sm text-gray-500 mt-1">Manage leads and appointment requests submitted via the contact form.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
           <thead>
             <tr className="bg-gray-50 border-b border-gray-100">
               <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Date</th>
               <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Patient Details</th>
               <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Message</th>
               <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-center">Status</th>
               <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-gray-50">
             {enquiries.map((e) => (
               <tr key={e._id} className="hover:bg-gray-50/50 transition-colors group">
                 <td className="px-6 py-6 text-sm text-gray-400 whitespace-nowrap">
                   {new Date(e.createdAt).toLocaleDateString()}
                 </td>
                 <td className="px-6 py-6">
                   <div className="font-bold text-brand-dark">{e.name}</div>
                   <div className="text-xs text-gray-500 mt-1">{e.phone}</div>
                   <div className="text-[10px] text-brand-teal uppercase font-bold tracking-tighter mt-1">{e.service || 'General Consultation'}</div>
                 </td>
                 <td className="px-6 py-6 max-w-xs">
                   <p className="text-sm text-gray-600 line-clamp-2" title={e.message}>{e.message}</p>
                 </td>
                 <td className="px-6 py-6 text-center">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      e.status === 'new' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                    }`}>
                      {e.status}
                    </span>
                 </td>
                 <td className="px-6 py-6 text-right">
                   <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {e.status === 'new' ? (
                        <button onClick={() => updateStatus(e._id, 'resolved')} className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100" title="Mark as Resolved"><FaCheck /></button>
                      ) : (
                        <button onClick={() => updateStatus(e._id, 'new')} className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200" title="Mark as New"><FaClock /></button>
                      )}
                      <button onClick={() => setDeleteId(e._id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100" title="Delete"><FaTrash /></button>
                   </div>
                 </td>
               </tr>
             ))}
             {enquiries.length === 0 && (
               <tr>
                 <td colSpan={5} className="px-6 py-20 text-center text-gray-400 italic">
                    <FaEnvelopeOpenText className="text-4xl mx-auto mb-4 opacity-20" />
                    No enquiries found yet.
                 </td>
               </tr>
             )}
           </tbody>
        </table>
      </div>

      <ConfirmModal 
        isOpen={!!deleteId} 
        onClose={() => setDeleteId(null)} 
        onConfirm={handleDelete}
        title="Delete Enquiry?"
        message="This will permanently remove this patient lead from your records."
      />
    </div>
  )
}
