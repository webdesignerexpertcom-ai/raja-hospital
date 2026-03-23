'use client'
import { useState, useEffect } from 'react'

export default function Testimonials({ testimonials }: { testimonials: any[] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (testimonials.length === 0) return
    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonials])

  if (!testimonials || testimonials.length === 0) return null

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container text-center">
        <span className="section-label">Patient Stories</span>
        <h2 className="section-title">
          What Our <span className="gradient-text">Patients Say</span>
        </h2>
        
        <div className="relative max-w-4xl mx-auto overflow-hidden mt-12">
          <div 
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {testimonials.map((t, i) => (
              <div key={t._id || i} className="min-w-full px-4">
                <div className="bg-brand-bg p-10 rounded-3xl border border-gray-100 relative">
                  <div className="text-4xl text-brand-teal/20 absolute top-6 left-6 font-serif">"</div>
                  <div className="text-yellow-400 mb-6 text-xl">
                    {'★'.repeat(t.rating)}{'☆'.repeat(5-t.rating)}
                  </div>
                  <p className="text-xl md:text-2xl text-gray-700 italic leading-relaxed mb-10">
                    {t.review}
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-12 bg-brand-blue/10 rounded-full flex items-center justify-center font-bold text-brand-blue uppercase">
                      {t.name.charAt(0)}
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-brand-dark">{t.name}</div>
                      <div className="text-sm text-gray-500">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setActive(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${active === i ? 'bg-brand-teal w-8' : 'bg-gray-200'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
