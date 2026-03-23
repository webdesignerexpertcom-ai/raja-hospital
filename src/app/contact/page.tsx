import connectDB from '@/lib/mongodb'
import ContactInfo from '@/lib/models/ContactInfo'
import ContactSection from '@/components/frontend/Contact'

export default async function ContactPage() {
  await connectDB()
  const info = await ContactInfo.findOne().lean()
  
  return (
    <div className="pt-20">
      <div className="bg-brand-blue py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Contact Us</h1>
        <p className="text-gray-300 max-w-2xl mx-auto">We are here to help you 24/7. Get in touch via phone, email, or our contact form.</p>
      </div>
      <ContactSection info={info} />
    </div>
  )
}
