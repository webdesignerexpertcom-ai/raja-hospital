'use client'
import { FaUserMd, FaClock, FaHandHoldingHeart, FaMicroscope, FaAward } from 'react-icons/fa'

export default function WhyChooseUs({ data }: { data?: any }) {
  const defaultItems = [
    { icon: <FaUserMd />, title: 'Elite Specialists', description: '100+ board-certified medical experts with international credentials.', color: 'text-primary' },
    { icon: <FaClock />, title: '24/7 Resilience', description: 'Continuous emergency, laboratory, and diagnostics availability.', color: 'text-emerald-500' },
    { icon: <FaHandHoldingHeart />, title: 'Patient-First Care', description: 'Financial transparency and compassionate personalized health plans.', color: 'text-purple-500' },
    { icon: <FaMicroscope />, title: 'Advanced Tech', description: 'Precision diagnostics powered by the latest clinical technology.', color: 'text-blue-500' },
    { icon: <FaAward />, title: 'Global Standards', description: 'NABH accredited facility ensuring the highest safety protocols.', color: 'text-amber-500' },
  ];

  const items = data?.items || defaultItems;

  return (
    <section id="whyus" className="py-32 lg:py-44 bg-slate-900 text-white relative overflow-hidden rounded-[3rem] lg:rounded-[5rem] mx-4 lg:mx-8 shadow-2xl">
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container relative z-10 text-center">
        <div className="max-w-3xl mx-auto mb-20 animate-fade-up">
          <div className="section-label bg-white/10 text-white border-white/20">Our Advantage</div>
          <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-white mb-8 leading-tight">
            Why Thousands Trust <br />
            <span className="text-primary italic font-serif">Raja Hospital.</span>
          </h2>
          <p className="text-xl text-slate-400 font-medium leading-relaxed">
            Uniting clinical brilliance with human compassion to redefine the healthcare experience in Hyderabad.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {items.map((item: any, i: number) => (
            <div key={i} className="group p-8 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-md hover:bg-white/10 hover:-translate-y-2 transition-all duration-500 shadow-xl">
              <div className={`text-4xl mb-6 transition-transform duration-500 group-hover:scale-125 ${item.color}`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-black mb-3 tracking-tighter">{item.title}</h3>
              <p className="text-sm text-slate-400 font-medium leading-relaxed group-hover:text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
