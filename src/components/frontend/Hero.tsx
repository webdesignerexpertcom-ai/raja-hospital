import Image from 'next/image'
import Link from 'next/link'

export default function Hero({ data }: { data: any }) {
  if (!data) return null;

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-brand-dark">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-blue/20 to-transparent"></div>
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-brand-teal/10 rounded-full blur-[100px]"></div>

      <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Content */}
        <div className="animate-fade-up">
          <div className="inline-block bg-brand-teal/20 text-brand-teal border border-brand-teal/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
            {data.badge || '🚑 24/7 Emergency Care Available'}
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6">
            {data.title} <br />
            <span className="gradient-text">{data.titleHighlight}</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed">
            {data.subtitle}
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <Link href={data.cta1Link} className="btn-primary text-lg">
              {data.cta1Text}
            </Link>
            <a href={data.cta2Link} className="btn-outline border-white/30 text-white hover:bg-white hover:text-brand-blue">
              {data.cta2Text}
            </a>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-white/10">
            {[
              { label: 'Years Experience', val: '15+', icon: '🏥' },
              { label: 'Patients Treated', val: '50,000+', icon: '👥' },
              { label: 'Expert Doctors', val: '100+', icon: '👨‍⚕️' },
              { label: 'Patient Rating', val: '4.9★', icon: '⭐' }
            ].map((b, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-2xl mb-1">{b.icon}</span>
                <span className="text-white font-bold text-lg">{b.val}</span>
                <span className="text-gray-400 text-[10px] uppercase tracking-widest leading-none">{b.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Real Image with decorative ring */}
        <div className="relative group lg:block hidden animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="absolute inset-0 bg-brand-teal/20 rounded-full blur-[100px] group-hover:bg-brand-teal/30 transition-all duration-700"></div>
          
          {/* Animated Ring */}
          <div className="absolute -inset-10 border-2 border-brand-teal/20 rounded-full animate-[spin_20s_linear_infinite] pointer-events-none"></div>

          <div className="relative rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl">
            <Image 
              src={data.bgImage || '/hospital-hero.jpg'} 
              alt="Raja Hospital Building"
              width={600}
              height={500}
              className="w-full h-auto object-cover transform scale-105 group-hover:scale-110 transition-transform duration-1000"
              priority
            />
            {/* Floating Label */}
            <div className="absolute bottom-4 left-4 right-4 bg-brand-dark/80 backdrop-blur-md border border-white/10 p-4 rounded-xl flex items-center gap-4">
              <span className="text-2xl">🏛️</span>
              <div>
                <div className="text-white font-bold text-sm">Raja Hospital</div>
                <div className="text-gray-400 text-xs">Hyderabad, Telangana</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
