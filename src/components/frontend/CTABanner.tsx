import Link from 'next/link'

export default function CTABanner() {
  return (
    <section id="cta-banner" className="py-20 bg-gradient-to-r from-brand-blue to-brand-teal text-white relative overflow-hidden">
      {/* Animated Bubbles */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full animate-bounce"></div>
      <div className="absolute top-20 right-10 w-20 h-20 bg-white/5 rounded-full animate-pulse"></div>

      <div className="container text-center relative z-10">
        <span className="bg-white/20 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block">Take Action Today</span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
          🌟 Your Health Cannot Wait
        </h2>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10">
          Don't delay your care. Our doctors are available now — book in minutes or call us directly.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link href="#contact" className="bg-white text-brand-blue px-10 py-4 rounded-full font-bold shadow-2xl hover:bg-gray-100 hover:scale-105 transition-all text-lg">
            📅 Book Your Appointment Now
          </Link>
          <a href="tel:+914012345678" className="border-2 border-white/40 px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-all text-lg">
            📞 Speak to a Doctor
          </a>
        </div>
      </div>
    </section>
  )
}
