import Link from 'next/link'

export default function Services({ services }: { services: any[] }) {
  if (!services || services.length === 0) return null;

  return (
    <section id="services" className="py-24 bg-brand-bg">
      <div className="container text-center">
        <span className="section-label">What We Offer</span>
        <h2 className="section-title">
          Our <span className="gradient-text">Medical Services</span>
        </h2>
        <p className="section-subtitle">
          Comprehensive, expert care across all specialties — delivered with compassion and precision.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {services.map((s, i) => (
            <div key={s._id || i} className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-brand-bg text-3xl rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                {s.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-brand-blue transition-colors">
                {s.title}
                {s.title === 'Emergency Care' && <small className="ml-2 text-brand-red text-[10px] uppercase font-bold">24/7</small>}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {s.description}
              </p>
              <Link href={s.link || '#contact'} className="text-brand-teal font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                {s.linkText || 'Learn More'} <span className="text-lg">→</span>
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 animate-fade-up">
          <Link href="#contact" className="btn-primary">
            📅 Book a Consultation Today
          </Link>
        </div>
      </div>
    </section>
  )
}
