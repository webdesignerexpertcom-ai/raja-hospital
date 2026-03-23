import connectDB from '@/lib/mongodb'
import About from '@/lib/models/About'
import AboutSection from '@/components/frontend/About'

export default async function AboutPage() {
  await connectDB()
  const about = await About.findOne().lean()
  
  return (
    <div className="pt-20">
      <div className="bg-brand-blue py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About Us</h1>
        <p className="text-gray-300 max-w-2xl mx-auto">Learn more about our mission, our history, and our commitment to your health.</p>
      </div>
      <AboutSection data={about} />
    </div>
  )
}
