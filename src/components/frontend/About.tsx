'use client'
import Image from 'next/image'
import { FaCheckCircle, FaQuoteLeft, FaHistory, FaHospitalSymbol, FaAward, FaShieldAlt } from 'react-icons/fa'

export default function About({ data }: { data: any }) {
  if (!data) return null;

  return (
    <section id="about" className="py-32 lg:py-52 relative overflow-hidden bg-white dark:bg-slate-950">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          
          {/* Left: Enhanced Depth Visual */}
          <div className="relative group">
            <div className="relative rounded-[4rem] overflow-hidden shadow-premium transition-all duration-1000 group-hover:shadow-2xl border-[12px] border-slate-50 dark:border-slate-900 group-hover:-rotate-1 scale-95 group-hover:scale-100">
               <div className="bg-slate-100 dark:bg-slate-800 aspect-[4/5] flex items-center justify-center text-[10rem] animate-pulse-soft">🏥</div>
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
            </div>
            
            {/* Absolute Trust Module */}
            <div className="absolute -bottom-12 -right-10 glass-panel p-10 rounded-[3rem] border-white/80 dark:border-white/10 animate-float shadow-premium max-w-[320px]">
              <div className="flex items-center gap-5 mb-6">
                <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center text-3xl shadow-xl shadow-primary/30">
                  <FaShieldAlt />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-1">Authenticated</div>
                  <div className="text-xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">NABH Standards</div>
                </div>
              </div>
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-widest text-[9px]">
                Certified Center of Clinical Excellence and Patient Safety.
              </p>
            </div>

            {/* Precision Grid Overlay */}
            <div className="absolute -top-16 -left-16 w-32 h-32 bg-[radial-gradient(var(--primary)_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-20" />
          </div>

          {/* Right: High-Contrast Narrative */}
          <div className="flex flex-col">
            <div className="section-label">Institutional Identity</div>
            <h2 className="mb-10 text-slate-900 dark:text-white leading-[0.95]">
              Compassionate Care <br />
              <span className="text-primary font-serif italic text-6xl lg:text-8xl">Beyond Boundaries.</span>
            </h2>
            
            <div className="space-y-10 text-lg lg:text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-16">
              {data.description.map((p: string, i: number) => (
                <p key={i} className="relative pl-10 border-l-4 border-primary/20 hover:border-primary transition-all duration-500 transform hover:translate-x-3">
                  {p}
                </p>
              ))}
            </div>

            <div className="relative p-12 bg-slate-50 dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-white/5 mb-16 group overflow-hidden">
               <FaQuoteLeft className="absolute -top-4 -left-4 text-primary/10 text-8xl transition-all duration-1000 group-hover:scale-125 group-hover:rotate-12" />
               <p className="relative z-10 text-2xl font-extrabold text-slate-900 dark:text-white leading-snug italic tracking-tight">
                 "{data.promise}"
               </p>
               <div className="absolute right-0 bottom-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
            </div>

            {/* Superior Stats Architecture */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              {data.stats.map((s: any, i: number) => (
                <div key={i} className="p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/5 shadow-premium rounded-[2.5rem] flex flex-col items-center md:items-start transition-all duration-500 hover:-translate-y-2 group">
                  <div className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter mb-2 group-hover:text-primary transition-colors">{s.value}</div>
                  <div className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{s.label}</div>
                  <div className="w-8 h-1 bg-primary/20 mt-4 rounded-full group-hover:w-full transition-all duration-700" />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
