import connectDB from '@/lib/mongodb'
import Hero from '@/lib/models/Hero'
import About from '@/lib/models/About'
import Service from '@/lib/models/Service'
import Testimonial from '@/lib/models/Testimonial'
import GalleryImage from '@/lib/models/GalleryImage'
import ContactInfo from '@/lib/models/ContactInfo'

import HeroSection from '@/components/frontend/Hero'
import AboutSection from '@/components/frontend/About'
import ServicesSection from '@/components/frontend/Services'
import WhyChooseUs from '@/components/frontend/WhyChooseUs'
import Testimonials from '@/components/frontend/Testimonials'
import Gallery from '@/components/frontend/Gallery'
import Contact from '@/components/frontend/Contact'
import CTABanner from '@/components/frontend/CTABanner'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  await connectDB()

  // Fetch all sections in parallel for SSR
  const [hero, about, services, testimonials, gallery, contact] = await Promise.all([
    Hero.findOne().lean(),
    About.findOne().lean(),
    Service.find({ active: true }).sort({ order: 1 }).lean(),
    Testimonial.find({ active: true }).sort({ createdAt: -1 }).lean(),
    GalleryImage.find().sort({ order: 1 }).lean(),
    ContactInfo.findOne().lean(),
  ])

  return (
    <>
      <HeroSection data={hero} />
      <AboutSection data={about} />
      <ServicesSection services={services} />
      <WhyChooseUs />
      <CTABanner />
      <Testimonials testimonials={testimonials} />
      <Gallery images={gallery} />
      <Contact info={contact} />
    </>
  )
}
