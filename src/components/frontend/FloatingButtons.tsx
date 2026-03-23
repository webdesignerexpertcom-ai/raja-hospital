'use client'
import { FaWhatsapp, FaPhoneAlt, FaCalendarCheck } from 'react-icons/fa'

export default function FloatingButtons() {
  return (
    <>
      {/* Premium Floating WhatsApp Dispatch */}
      <a 
        href="https://wa.me/914012345678" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-28 right-6 lg:bottom-12 lg:right-12 z-[45] w-16 h-16 bg-[#25D366] text-white rounded-[2rem] flex items-center justify-center text-3xl shadow-2xl hover:scale-110 hover:-rotate-6 active:scale-95 transition-all duration-500 group"
        aria-label="Clinical WhatsApp Dispatch"
      >
        <span className="absolute inset-0 rounded-[2rem] animate-ping bg-[#25D366] opacity-20 group-hover:opacity-40"></span>
        <FaWhatsapp className="relative z-10 transition-transform group-hover:scale-110" />
      </a>

      {/* Mobile Elite Clinical CTA Bar */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] glass-panel p-3 rounded-[2.5rem] border-white/40 dark:border-white/10 shadow-3xl grid grid-cols-2 gap-3 transition-all duration-500 animate-fade-up">
        <a 
          href="tel:+914012345678" 
          className="flex items-center justify-center gap-3 bg-primary text-white py-4 rounded-[1.75rem] font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/20 active:scale-95 transition-all duration-300"
        >
          <FaPhoneAlt className="text-[10px]" /> Call Center
        </a>
        <a 
          href="#contact" 
          className="flex items-center justify-center gap-3 glass-panel border-none bg-slate-900 text-white py-4 rounded-[1.75rem] font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all duration-300"
        >
          <FaCalendarCheck className="text-[10px]" /> Book Now
        </a>
      </div>
    </>
  )
}
