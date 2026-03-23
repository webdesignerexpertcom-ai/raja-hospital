import { FaEnvelope, FaStethoscope, FaImages, FaStar } from 'react-icons/fa'
import Link from 'next/link'
import connectDB from '@/lib/mongodb'
import Enquiry from '@/lib/models/Enquiry'
import Service from '@/lib/models/Service'
import Testimonial from '@/lib/models/Testimonial'
import GalleryImage from '@/lib/models/GalleryImage'

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  await connectDB()

  const [enqs, services, reviews, images] = await Promise.all([
    Enquiry.countDocuments({ status: 'new' }),
    Service.countDocuments(),
    Testimonial.countDocuments(),
    GalleryImage.countDocuments(),
  ])

  const stats = [
    { label: 'New Enquiries', val: enqs, icon: <FaEnvelope />, color: 'bg-orange-100 text-orange-600', href: '/admin/enquiries' },
    { label: 'Total Services', val: services, icon: <FaStethoscope />, color: 'bg-blue-100 text-blue-600', href: '/admin/services' },
    { label: 'Patient Reviews', val: reviews, icon: <FaStar />, color: 'bg-yellow-100 text-yellow-600', href: '/admin/testimonials' },
    { label: 'Gallery Images', val: images, icon: <FaImages />, color: 'bg-purple-100 text-purple-600', href: '/admin/gallery' },
  ]

  return (
    <div className="space-y-10 animate-fade-up">
      <div>
        <h1 className="text-3xl font-bold text-brand-dark">Welcome back, Admin</h1>
        <p className="text-gray-500 mt-1">Here is what's happening at Raja Hospital today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <Link key={i} href={s.href} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
            <div className="flex items-center justify-between mb-4">
               <div className={`w-12 h-12 ${s.color} rounded-2xl flex items-center justify-center text-xl`}>{s.icon}</div>
               <span className="text-xs font-bold text-brand-teal group-hover:underline">Manage →</span>
            </div>
            <div className="text-3xl font-bold text-brand-dark">{s.val}</div>
            <div className="text-sm font-medium text-gray-500 mt-1">{s.label}</div>
          </Link>
        ))}
      </div>

      <div className="bg-brand-blue/5 p-8 rounded-3xl border border-brand-blue/10 flex flex-col lg:flex-row items-center justify-between gap-8">
         <div className="max-w-xl text-center lg:text-left">
           <h3 className="text-xl font-bold text-brand-blue mb-2">CMS Quick Guide</h3>
           <p className="text-gray-600">Use the sidebar to update individual sections of your website. Changes are reflected instantly on the homepage. Remember to upload high-quality images for the hero and gallery sections.</p>
         </div>
         <Link href="/" target="_blank" className="btn-primary whitespace-nowrap">👁️ View Website</Link>
      </div>
    </div>
  )
}
