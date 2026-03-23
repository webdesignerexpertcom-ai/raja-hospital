import { FaEnvelope, FaStethoscope, FaImages, FaStar, FaChartLine, FaShieldAlt, FaRocket } from 'react-icons/fa'
import Link from 'next/link'
import connectDB from '@/lib/mongodb'
import Enquiry from '@/lib/models/Enquiry'
import Service from '@/lib/models/Service'
import Testimonial from '@/lib/models/Testimonial'
import GalleryImage from '@/lib/models/GalleryImage'

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  await connectDB()

  const [enqs, services, reviews, images] = await Promise.all([
    Enquiry.countDocuments({ status: 'new' }),
    Service.countDocuments(),
    Testimonial.countDocuments(),
    GalleryImage.countDocuments(),
  ])

  const stats = [
    { label: 'Pending Dispatch', val: enqs, icon: <FaEnvelope />, glow: 'shadow-primary/20', color: 'bg-primary/10 text-primary', href: '/admin/enquiries' },
    { label: 'Active Services', val: services, icon: <FaStethoscope />, glow: 'shadow-blue-500/20', color: 'bg-blue-500/10 text-blue-500', href: '/admin/services' },
    { label: 'Clinical Feedback', val: reviews, icon: <FaStar />, glow: 'shadow-emerald-500/20', color: 'bg-emerald-500/10 text-emerald-500', href: '/admin/testimonials' },
    { label: 'Visual Archives', val: images, icon: <FaImages />, glow: 'shadow-purple-500/20', color: 'bg-purple-500/10 text-purple-500', href: '/admin/gallery' },
  ]

  return (
    <div className="space-y-12 animate-fade-up">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <h1 className="text-5xl font-black tracking-tighter text-foreground mb-3">System <span className="text-primary italic font-serif">Intelligence.</span></h1>
          <p className="text-xl text-muted-foreground font-medium">Monitoring the administrative pulse of Raja Hospital Clinical OS.</p>
        </div>
        <div className="flex items-center gap-4 px-6 py-3 glass-panel border-white/40 dark:border-white/5 rounded-2xl shadow-premium">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-black text-foreground uppercase tracking-[0.25em]">Cloud Connectivity Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <Link key={i} href={s.href} className="glass-card group relative overflow-hidden border-none shadow-premium hover:shadow-primary/10 transition-all duration-700">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/0 to-primary/5 rotate-45 translate-x-16 -translate-y-16 transition-transform group-hover:translate-x-12 group-hover:-translate-y-12" />
            
            <div className="flex items-center justify-between mb-8">
               <div className={`w-16 h-16 ${s.color} shadow-lg ${s.glow} border-none rounded-2xl flex items-center justify-center text-3xl transition-transform group-hover:scale-110 duration-700`}>
                {s.icon}
               </div>
               <div className="w-10 h-10 glass-panel border-none flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-white transition-all duration-500 rounded-xl">
                <FaChartLine className="text-xs" />
               </div>
            </div>
            
            <div className="text-5xl font-black text-foreground tracking-tighter group-hover:translate-x-1 transition-transform duration-500">{s.val}</div>
            <div className="text-xs font-black text-muted-foreground mt-2 uppercase tracking-[0.2em]">{s.label}</div>
            
            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[10px] font-black text-primary uppercase tracking-[0.25em] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
              Synchronize Data <span className="text-base">→</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="glass-panel p-10 lg:p-16 relative overflow-hidden group border-none shadow-premium">
         {/* Decorative Background */}
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -mr-64 -mt-64 transition-transform group-hover:scale-110 duration-1000" />
         
         <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
           <div className="max-w-3xl text-center lg:text-left">
             <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center text-3xl mb-8 animate-float">
                <FaShieldAlt />
             </div>
             <h3 className="text-4xl font-black text-foreground mb-6 tracking-tighter leading-tight">
               Enterprise <span className="text-primary">Clinical Hub.</span>
             </h3>
             <p className="text-xl text-muted-foreground font-medium leading-relaxed mb-8">
               Welcome to the elite core of Raja Hospital. Every modification is secured via 256-bit encryption and synchronized across the global clinical network. Manage institutional identity, patient inquiries, and visual assets with precision.
             </p>
             <div className="flex flex-wrap items-center gap-6 justify-center lg:justify-start">
                <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 rounded-full text-[10px] font-black uppercase tracking-widest text-muted-foreground shadow-sm">
                   <span className="w-2 h-2 bg-emerald-500 rounded-full" /> SSL SECURE
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 rounded-full text-[10px] font-black uppercase tracking-widest text-muted-foreground shadow-sm">
                   <span className="w-2 h-2 bg-blue-500 rounded-full" /> REAL-TIME SYNC
                </div>
             </div>
           </div>
           
           <div className="flex flex-col items-center gap-6">
             <Link href="/" target="_blank" className="btn-premium py-6 px-12 text-sm group flex items-center gap-4">
                Launch Live Portal <FaRocket className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
             </Link>
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground opacity-60">System Version 2.4.0 High-Performance</span>
           </div>
         </div>
      </div>
    </div>
  )
}

