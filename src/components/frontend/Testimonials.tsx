'use client'
import { useState, useEffect } from 'react'
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight, FaUserCheck, FaAward } from 'react-icons/fa'

export default function Testimonials({ testimonials }: { testimonials: any[] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (testimonials.length === 0) return
    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length)
    }, 10000)
    return () => clearInterval(interval)
  }, [testimonials])

  if (!testimonials || testimonials.length === 0) return null

  return (
    <section id="reviews" className="py-32 lg:py-52 relative overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Precision Background Strategy */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container relative z-10 text-center">
        <div className="max-w-4xl mx-auto mb-24 animate-fade-up">
          <div className="section-label">Patient Feedback</div>
          <h2 className="mb-10 text-slate-900 dark:text-white leading-[0.95]">
            Real Stories, <span className="text-primary font-serif italic text-6xl lg:text-8xl">Clinical Trust.</span>
          </h2>
          <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
            Hear from the families we have had the institutional privilege to serve with compassionate excellence.
          </p>
        </div>
        
        <div className="relative max-w-6xl mx-auto overflow-hidden mt-16 group">
          <div 
            className="flex transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {testimonials.map((t, i) => (
              <div key={t._id || i} className="min-w-full px-4 lg:px-20">
                <div className="bg-white dark:bg-slate-900 p-16 lg:p-28 rounded-[4rem] relative overflow-hidden border border-slate-100 dark:border-white/5 shadow-premium">
                  {/* Subtle Background Mark */}
                  <FaQuoteLeft className="absolute -top-10 -left-10 text-primary/5 text-[15rem] -rotate-12 pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
                  
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="flex gap-2 text-primary mb-12">
                      {[...Array(5)].map((_, starI) => (
                        <FaStar key={starI} className={`text-3xl ${starI < t.rating ? 'fill-primary' : 'fill-slate-100 dark:fill-white/5'}`} />
                      ))}
                    </div>

                    <p className="text-2xl lg:text-5xl text-slate-900 dark:text-white font-black tracking-tighter leading-[1.2] mb-16 italic max-w-4xl">
                      "{t.review}"
                    </p>

                    <div className="flex items-center gap-8 pt-12 border-t border-slate-50 dark:border-white/5 w-full justify-center">
                      <div className="w-20 h-20 bg-primary/10 text-primary rounded-[2rem] flex items-center justify-center font-black text-3xl shadow-inner uppercase transform hover:rotate-6 transition-transform">
                        {t.name.charAt(0)}
                      </div>
                      <div className="text-left">
                        <div className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">{t.name}</div>
                        <div className="flex items-center gap-3">
                           <FaUserCheck className="text-emerald-500 text-sm" />
                           <div className="text-xs font-black uppercase tracking-[0.25em] text-primary opacity-60">{t.role || 'Verified Patient'}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Precision Navigation Overlay */}
          <button 
            onClick={() => setActive(prev => (prev === 0 ? testimonials.length - 1 : prev - 1))}
            className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-16 h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center text-primary border border-slate-100 dark:border-white/10 shadow-premium hover:bg-primary hover:text-white transition-all duration-500 z-20 opacity-0 group-hover:opacity-100 -translate-x-10 group-hover:translate-x-0"
          >
            <FaChevronLeft className="text-xl" />
          </button>
          <button 
            onClick={() => setActive(prev => (prev + 1) % testimonials.length)}
            className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-16 h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center text-primary border border-slate-100 dark:border-white/10 shadow-premium hover:bg-primary hover:text-white transition-all duration-500 z-20 opacity-0 group-hover:opacity-100 translate-x-10 group-hover:translate-x-0"
          >
            <FaChevronRight className="text-xl" />
          </button>
        </div>

        {/* Global Progress Indicators */}
        <div className="flex justify-center gap-5 mt-20">
          {testimonials.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setActive(i)}
              className={`h-2.5 rounded-full transition-all duration-1000 ${active === i ? 'bg-primary w-20 shadow-lg shadow-primary/20' : 'bg-slate-200 dark:bg-slate-800 w-2.5 hover:w-10 hover:bg-primary/30'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
