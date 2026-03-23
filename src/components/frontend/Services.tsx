'use client'
import Link from 'next/link'
import { FaArrowRight, FaStethoscope, FaFlask, FaBrain, FaHeartbeat, FaSyringe, FaNotesMedical, FaPlusCircle, FaCalendarAlt } from 'react-icons/fa'

export default function Services({ services }: { services: any[] }) {
  if (!services || services.length === 0) return null;

  return (
    <section id="services" className="py-32 lg:py-52 overflow-hidden relative bg-slate-50 dark:bg-slate-900/20">
      {/* Precision Background Strategy */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-white dark:from-slate-950 to-transparent pointer-events-none" />
      
      <div className="container relative z-10 text-center">
        <div className="max-w-4xl mx-auto mb-24 animate-fade-up">
          <div className="section-label">Medical Excellence</div>
          <h2 className="mb-10 text-slate-900 dark:text-white leading-[0.95]">
            Our Clinical <span className="text-primary font-serif italic text-6xl lg:text-8xl">Specialties.</span>
          </h2>
          <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
            State-of-the-art medical solutions delivered with compassionate expertise and cutting-edge clinical precision.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <div key={s._id || i} className="bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] border border-slate-100 dark:border-white/5 shadow-premium hover:shadow-2xl hover:-translate-y-3 transition-all duration-700 text-left group relative overflow-hidden">
               {/* Accent Signal */}
               <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-[60px] -mr-20 -mt-20 group-hover:bg-primary/20 transition-all duration-1000" />
               
               <div className="w-20 h-20 rounded-3xl bg-slate-50 dark:bg-slate-800 text-primary flex items-center justify-center text-4xl mb-10 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-inner ring-1 ring-slate-100 dark:ring-white/10">
                 {s.icon || <FaStethoscope />}
               </div>

               <h3 className="mb-6 text-slate-900 dark:text-white flex items-center justify-between gap-4">
                 {s.title}
                 {s.title === 'Emergency Care' && (
                   <span className="px-4 py-1.5 rounded-full bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 text-[10px] font-black uppercase tracking-[0.2em] border border-red-100 dark:border-red-500/20 animate-pulse">
                     Critical 24/7
                   </span>
                 )}
               </h3>

               <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-[1.6] mb-12 min-h-[6rem] opacity-80 group-hover:opacity-100 transition-opacity">
                 {s.description}
               </p>

               <div className="flex items-center justify-between pt-10 border-t border-slate-50 dark:border-white/5">
                 <Link href={s.link || '#contact'} className="inline-flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-primary group/link">
                   <span className="relative">
                      {s.linkText || 'Explore Department'}
                      <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-500 group-hover/link:w-full" />
                   </span>
                   <FaArrowRight className="text-xs transition-transform duration-500 group-hover/link:translate-x-3" />
                 </Link>
                 <FaPlusCircle className="text-primary/10 text-2xl group-hover:text-primary/40 transition-all" />
               </div>
            </div>
          ))}
        </div>

        {/* Global Conversion Module */}
        <div className="mt-24 lg:mt-40 p-16 lg:p-24 bg-white dark:bg-slate-900 rounded-[4rem] border border-slate-100 dark:border-white/5 shadow-premium flex flex-col lg:flex-row items-center justify-between gap-16 animate-fade-up relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(var(--primary),0.05),transparent_40%)]" />
           
           <div className="text-left relative z-10 max-w-2xl">
              <div className="section-label !mb-6">Global Patient Coordination</div>
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4 leading-tight">Need Specialized <br /><span className="text-primary italic font-serif">Clinical Advice?</span></h2>
              <p className="text-xl text-slate-500 dark:text-slate-400 font-medium">Schedule a priority consultation with our board-certified clinical experts for precise diagnostic evaluation.</p>
           </div>
           <div className="relative z-10">
              <Link href="#contact" className="btn-premium h-24 px-16 text-sm shadow-2xl shadow-primary/30 active:scale-95 group">
                 <FaCalendarAlt className="text-xl" /> Secure Surgical Appointment
              </Link>
           </div>
        </div>
      </div>
    </section>
  )
}
