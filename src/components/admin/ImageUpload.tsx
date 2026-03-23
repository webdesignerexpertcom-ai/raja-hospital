'use client'
import { useState } from 'react'
import { FaCloudUploadAlt, FaTimes } from 'react-icons/fa'
import { toast } from 'react-hot-toast'
import Image from 'next/image'

export default function ImageUpload({ value, onChange }: { value: string, onChange: (val: string) => void }) {
  const [uploading, setUploading] = useState(false)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (res.ok) {
        onChange(data.url)
        toast.success('Image uploaded')
      } else {
        toast.error(data.error || 'Upload failed')
      }
    } catch {
      toast.error('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-4">
      {value ? (
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-brand-teal/20 group">
          <Image src={value} alt="Upload preview" fill className="object-cover" />
          <button 
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 bg-brand-red text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <FaTimes />
          </button>
        </div>
      ) : (
        <label className={`w-full aspect-video border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-brand-teal hover:bg-brand-teal/5 transition-all text-gray-400 ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
          <div className="text-4xl mb-4">
            <FaCloudUploadAlt />
          </div>
          <span className="font-bold underline text-sm">{uploading ? 'Uploading...' : 'Click to Upload Image'}</span>
          <span className="text-[10px] uppercase tracking-widest mt-1">PNG, JPG, WEBP only</span>
          <input type="file" className="hidden" accept="image/*" onChange={handleUpload} />
        </label>
      )}
    </div>
  )
}
