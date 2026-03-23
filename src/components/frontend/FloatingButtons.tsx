'use client'
import { FaWhatsapp, FaPhoneAlt, FaCalendarCheck } from 'react-icons/fa'

export default function FloatingButtons() {
  return (
    <>
      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/914012345678" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 md:bottom-8 md:right-8 z-[45] w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center text-3xl shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full animate-ping bg-[#25D366] opacity-40"></span>
        <FaWhatsapp className="relative z-10" />
      </a>

      {/* Mobile Sticky CTA Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-gray-100 p-3 grid grid-cols-2 gap-3 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <a 
          href="tel:+914012345678" 
          className="flex items-center justify-center gap-2 bg-brand-blue text-white py-3 rounded-xl font-bold active:scale-95 transition-transform"
        >
          <FaPhoneAlt size={14} /> Call Now
        </a>
        <a 
          href="#contact" 
          className="flex items-center justify-center gap-2 bg-brand-teal text-white py-3 rounded-xl font-bold active:scale-95 transition-transform"
        >
          <FaCalendarCheck size={14} /> Book Now
        </a>
      </div>
    </>
  )
}
