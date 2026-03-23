'use client'
import { useState } from 'react'
import Image from 'next/image'
import { FaExpand, FaTimes, FaHospital, FaShieldAlt, FaImages } from 'react-icons/fa'

export default function Gallery({ images }: { images: any[] }) {
  const [selected, setSelected] = useState<any>(null)

  if (!images || images.length === 0) return null;

  return (
    <section id="gallery" className="py-32 lg:py-52 relative bg-white dark:bg-slate-950 overflow-hidden">
      {/* Precision Background Strategy */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-slate-50 dark:from-slate-900/20 to-transparent pointer-events-none" />
      
      <div className="container relative z-10 text-center">
        <div className="max-w-4xl mx-auto mb-24 animate-fade-up">
          <div className="section-label">Visual Documentation</div>
          <h2 className="mb-10 text-slate-900 dark:text-white leading-[0.95]">
            Our Clinical <span className="text-primary font-serif italic text-6xl lg:text-8xl">Environment.</span>
          </h2>
          <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
            Explore our state-of-the-art clinical facilities designed for patient comfort, safety, and operational excellence.
          </p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10 mt-16 animate-fade-up">
          {images.map((img, i) => (
            <div 
              key={img._id || i}
              className={`group relative rounded-[3rem] lg:rounded-[4rem] overflow-hidden cursor-pointer shadow-premium hover:shadow-2xl transition-all duration-1000 bg-slate-50 dark:bg-slate-900 border-[12px] border-white dark:border-slate-800 hover:-translate-y-4 ${i % 3 === 0 ? 'lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto' : 'aspect-square'}`}
              onClick={() => setSelected(img)}
            >
              {img.url ? (
                <Image 
                  src={img.url} 
                  alt={img.caption || 'Hospital Documentation'} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-1000" 
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-8xl text-primary/10">
                  <FaHospital />
                </div>
              )}
              
              {/* Refined Institutional Overlay */}
              <div className="absolute inset-x-6 bottom-6 lg:inset-x-10 lg:bottom-10 glass-panel p-6 lg:p-8 rounded-[2rem] border-white/60 dark:border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-10 group-hover:translate-y-0">
                 <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                       <div className="text-[10px] font-black uppercase tracking-[0.25em] text-primary mb-1">Asset ID #0{i + 1}</div>
                       <div className="text-lg font-black text-slate-900 dark:text-white tracking-tighter truncate">{img.caption || 'Clinical Suite'}</div>
                    </div>
                    <div className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-primary/20">
                       <FaExpand />
                    </div>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen High-Resolution Lightbox */}
      {selected && (
        <div className="fixed inset-0 z-[100] bg-slate-950/98 backdrop-blur-2xl flex flex-col items-center justify-center p-6 lg:p-24 transition-all duration-700" onClick={() => setSelected(null)}>
           <button 
             className="absolute top-12 right-12 w-20 h-20 bg-white/10 text-white rounded-full flex items-center justify-center text-4xl hover:bg-primary hover:text-white transition-all duration-500 z-[110] border border-white/20 shadow-2xl" 
             onClick={() => setSelected(null)}
           >
             <FaTimes />
           </button>
           
           <div className="relative w-full max-w-7xl h-full rounded-[4rem] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)] animate-fade-up" onClick={e => e.stopPropagation()}>
              {selected.url ? (
                <Image src={selected.url} alt={selected.caption} fill className="object-cover" />
              ) : (
                <div className="w-full h-full bg-slate-900 flex items-center justify-center text-[15rem] text-primary/5">
                   <FaHospital />
                </div>
              )}
              
              {/* Premium Asset Branding */}
              <div className="absolute bottom-12 left-12 right-12 glass-panel p-10 rounded-[3rem] border-white/20 flex flex-col lg:flex-row items-center justify-between gap-8 animate-float">
                 <div>
                    <div className="flex items-center gap-4 mb-3">
                       <FaShieldAlt className="text-primary text-lg" />
                       <div className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Institutional Documentation</div>
                    </div>
                    <h3 className="text-white text-3xl font-black tracking-tighter">{selected.caption || 'Advanced Clinical Facility'}</h3>
                    <p className="text-white/40 text-xs font-bold mt-2 uppercase tracking-[0.2em]">Raja Hospital · Clinical Assets Registry</p>
                 </div>
                 <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center text-3xl text-white">
                       <FaImages />
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </section>
  )
}
