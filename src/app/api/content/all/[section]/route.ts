import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Hero from '@/lib/models/Hero'
import About from '@/lib/models/About'
import Service from '@/lib/models/Service'
import Testimonial from '@/lib/models/Testimonial'
import GalleryImage from '@/lib/models/GalleryImage'
import ContactInfo from '@/lib/models/ContactInfo'
import Seo from '@/lib/models/Seo'

export async function GET(
  request: Request,
  { params }: { params: { section: string } }
) {
  try {
    await connectDB()
    const { section } = params

    let data
    switch (section) {
      case 'hero': data = await Hero.findOne(); break
      case 'about': data = await About.findOne(); break
      case 'services': data = await Service.find({ active: true }).sort({ order: 1 }); break
      case 'testimonials': data = await Testimonial.find({ active: true }); break
      case 'gallery': data = await GalleryImage.find().sort({ order: 1 }); break
      case 'contact': data = await ContactInfo.findOne(); break
      case 'seo':
        const url = new URL(request.url)
        const page = url.searchParams.get('page') || 'home'
        data = await Seo.findOne({ page }); break
      default:
        return NextResponse.json({ error: 'Section not found' }, { status: 404 })
    }

    return NextResponse.json(data || {})
  } catch (error) {
    console.error(`Content API error (${params.section}):`, error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
