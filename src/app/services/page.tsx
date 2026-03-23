import connectDB from '@/lib/mongodb'
import Service from '@/lib/models/Service'
import ServicesSection from '@/components/frontend/Services'

export default async function ServicesPage() {
  await connectDB()
  const services = await Service.find({ active: true }).sort({ order: 1 }).lean()
  
  return (
    <div className="pt-20">
      <div className="bg-brand-blue py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Services</h1>
        <p className="text-gray-300 max-w-2xl mx-auto">Comprehensive healthcare across all major specialties, specialized for every age and stage of life.</p>
      </div>
      <ServicesSection services={services} />
    </div>
  )
}
