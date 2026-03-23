export default function WhyChooseUs({ data }: { data?: any }) {
  const defaultItems = [
    { icon: '👨‍⚕️', title: 'Experienced Doctors', description: '100+ specialists with national & international credentials' },
    { icon: '🕐', title: '24/7 Availability', description: 'Always open — emergency, OPD, and lab services round the clock' },
    { icon: '💰', title: 'Affordable Care', description: 'Transparent billing, insurance support, and flexible payment options' },
    { icon: '🔬', title: 'Advanced Diagnostics', description: 'State-of-the-art equipment for precise, rapid diagnoses' },
    { icon: '❤️', title: 'Personalized Treatment', description: 'Every patient is unique — care plans tailored just for you' },
  ];

  const items = data?.items || defaultItems;

  return (
    <section id="why" className="py-24 bg-brand-dark text-white relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-teal/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-[120px]"></div>

      <div className="container text-center relative z-10">
        <span className="section-label border-brand-teal/20 text-brand-teal">Our Advantage</span>
        <h2 className="section-title text-white">
          Why Choose <span className="text-brand-teal">Raja Hospital?</span>
        </h2>
        <p className="section-subtitle text-gray-400">
          Thousands of families across Hyderabad trust us for the care that matters most.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-12">
          {items.map((item: any, i: number) => (
            <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm hover:bg-white/10 hover:scale-105 transition-all duration-300">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-gray-400 group-hover:text-gray-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
