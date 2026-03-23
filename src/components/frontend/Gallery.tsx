'use client'
import { useState } from 'react'
import Image from 'next/image'

export default function Gallery({ images }: { images: any[] }) {
  const [selected, setSelected] = useState<any>(null)

  if (!images || images.length === 0) return null;

  return (
    <section id="gallery" className="py-24 bg-brand-bg">
      <div className="container text-center">
        <span className="section-label">A Glimpse Inside</span>
        <h2 className="section-title">
          Our <span className="gradient-text">Hospital Gallery</span>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12">
          {images.map((img, i) => (
            <div 
              key={img._id || i}
              className="group relative aspect-square bg-gray-200 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all"
              onClick={() => setSelected(img)}
            >
              {img.url ? (
                <Image src={img.url} alt={img.caption} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl">🏥</div>
              )}
              <div className="absolute inset-0 bg-brand-blue/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white text-2xl">🔍</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {selected && (
        <div className="fixed inset-0 z-[100] bg-brand-dark/95 flex flex-col items-center justify-center p-6 animate-fade-in" onClick={() => setSelected(null)}>
           <button className="absolute top-8 right-8 text-white text-4xl" onClick={() => setSelected(null)}>✕</button>
           <div className="relative w-full max-w-5xl h-[70vh] rounded-2xl overflow-hidden border border-white/10 shadow-3xl" onClick={e => e.stopPropagation()}>
              {selected.url ? (
                <Image src={selected.url} alt={selected.caption} fill className="object-contain" />
              ) : (
                <div className="w-full h-full bg-white/5 flex items-center justify-center text-9xl">🏥</div>
              )}
           </div>
           <div className="mt-8 text-white text-xl font-medium">{selected.caption || 'Hospital Interior'}</div>
        </div>
      )}
    </section>
  )
}
