import Image from 'next/image'

export default function About({ data }: { data: any }) {
  if (!data) return null;

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
               <div className="bg-brand-blue/5 aspect-square flex items-center justify-center text-8xl">🏥</div>
            </div>
            
            {/* Float Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white shadow-2xl p-6 rounded-2xl flex items-center gap-4 border border-gray-100 animate-bounce">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">✓</div>
              <div className="flex flex-col">
                <span className="font-bold text-brand-blue uppercase text-xs tracking-widest">NABH Accredited</span>
                <span className="text-gray-500 text-sm">Trusted Quality</span>
              </div>
            </div>
          </div>

          {/* Right: Content Side */}
          <div className="flex flex-col">
            <span className="section-label">About Raja Hospital</span>
            <h2 className="section-title">
              Trusted Care for <span className="gradient-text">Every Family</span>
            </h2>
            
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg mb-10">
              {data.description.map((p: string, i: number) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="p-6 bg-brand-bg rounded-2xl border-l-4 border-brand-teal font-medium text-brand-blue italic mb-12">
              "{data.promise}"
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {data.stats.map((s: any, i: number) => (
                <div key={i} className="p-4 bg-white border border-gray-100 shadow-sm rounded-xl">
                  <div className="text-2xl font-bold text-brand-blue mb-1">{s.value}</div>
                  <div className="text-xs uppercase tracking-wider text-gray-500 font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
