'use client'
import Image from 'next/image'
import Link from 'next/link'
import { FaCalendarAlt, FaArrowRight, FaUserMd, FaHospital, FaAward, FaShieldAlt, FaStar, FaUserCheck } from 'react-icons/fa'

export default function Hero({ data }: { data: any }) {
  if (!data) return null;

  return (
    <section id="hero" className="relative pt-44 pb-32 lg:pt-60 lg:pb-52 overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Precision Layered Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_20%,rgba(var(--primary),0.08),transparent_50%)]" />
        <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,rgba(var(--primary),0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] dark:opacity-[0.05]" />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-20 items-center">
          
          {/* Left: Authority Content */}
          <div className="lg:col-span-12 xl:col-span-7 space-y-12">
            <div className="animate-fade-up">
              <div className="section-label inline-flex items-center gap-3">
                <FaShieldAlt className="text-secondary-500 animate-pulse" />
                {data.badge || 'Accredited Multi-Specialty Hospital'}
              </div>
              
              <h1 className="mb-10 text-slate-900 dark:text-white">
                {data.title} <br />
                <span className="text-primary italic font-serif relative">
                  {data.titleHighlight}
                  <svg className="absolute -bottom-4 left-0 w-full h-4 text-primary/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </span>
              </h1>

              <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 font-medium max-w-3xl leading-relaxed mb-12">
                {data.subtitle}
              </p>

              <div className="flex flex-wrap gap-8 mb-20">
                <Link href={data.cta1Link} className="btn-premium px-12 h-20 text-sm group">
                  {data.cta1Text} 
                  <FaCalendarAlt className="text-lg transition-transform group-hover:scale-110" />
                </Link>
                <a href={data.cta2Link} className="btn-outline px-12 h-20 text-sm group">
                  {data.cta2Text}
                  <FaArrowRight className="text-lg transition-transform group-hover:translate-x-2" />
                </a>
              </div>

              {/* Dynamic Trust Infrastructure (Clinical Proof Bar) */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-10 bg-white dark:bg-slate-900 rounded-[3rem] shadow-premium border border-slate-100 dark:border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -mr-32 -mt-32 transition-all duration-1000 group-hover:scale-150" />
                
                {[
                  { label: 'Excellence', val: '15+', sub: 'Years', icon: <FaAward />, color: 'text-amber-500' },
                  { label: 'Clinical Care', val: '50K+', sub: 'Patients', icon: <FaUserCheck />, color: 'text-primary' },
                  { label: 'Specialists', val: '100+', sub: 'Doctors', icon: <FaUserMd />, color: 'text-emerald-500' },
                  { label: 'Patient Rating', val: '4.9★', sub: 'Trust', icon: <FaStar />, color: 'text-amber-400' }
                ].map((b, i) => (
                  <div key={i} className="relative z-10 flex flex-col items-center md:items-start group/item">
                    <span className={`text-2xl mb-4 transition-transform duration-500 group-hover/item:scale-125 ${b.color}`}>{b.icon}</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">{b.val}</span>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{b.sub}</span>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[.25em] text-slate-400 mt-2 opacity-60">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Clinical Visual Depth */}
          <div className="lg:col-span-12 xl:col-span-5 relative group hidden xl:block">
            <div className="relative rounded-[4rem] overflow-hidden border-[16px] border-white dark:border-slate-800 shadow-premium group-hover:shadow-2xl transition-all duration-1000 group-hover:-translate-y-4">
              <Image 
                src={data.bgImage || '/hospital-hero.jpg'} 
                alt="Raja Hospital Excellence"
                width={800}
                height={1200}
                className="w-full h-[750px] object-cover transition-transform duration-1000 group-hover:scale-110"
                priority
              />
              
              {/* Dynamic Overlay Module */}
              <div className="absolute bottom-10 left-10 right-10 glass-panel p-8 rounded-[2.5rem] border-white/60 dark:border-white/10 flex items-center gap-6 animate-float">
                <div className="w-16 h-16 bg-emerald-500 text-white rounded-2xl flex items-center justify-center text-3xl shadow-xl shadow-emerald-500/30">
                  <FaHospital />
                </div>
                <div>
                  <div className="text-slate-900 dark:text-white font-black text-xl tracking-tight">Center of Excellence</div>
                  <div className="text-slate-500 dark:text-slate-400 text-xs font-black uppercase tracking-[0.2em] mt-1">Institutional Leadership</div>
                </div>
              </div>
            </div>

            {/* Sub-Visual Authority Cards */}
            <div className="absolute -top-12 -left-12 p-8 bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-premium border border-slate-100 dark:border-white/5 animate-float delay-1000">
               <div className="flex items-center gap-4">
                 <div className="w-4 h-4 rounded-full bg-emerald-500 animate-pulse" />
                 <span className="text-xs font-black uppercase tracking-widest">Live: Clinical Status</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Authority Foundation Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background via-background/40 to-transparent z-10 pointer-events-none"></div>
    </section>
  )
}
