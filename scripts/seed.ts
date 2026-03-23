import { config } from 'dotenv'
config({ path: '.env.local' })
config() // fallback to .env
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import Hero from '../src/lib/models/Hero'
import About from '../src/lib/models/About'
import Service from '../src/lib/models/Service'
import ContactInfo from '../src/lib/models/ContactInfo'
import Seo from '../src/lib/models/Seo'
import AdminUser from '../src/lib/models/AdminUser'

const MONGODB_URI = process.env.MONGODB_URI!

async function seed() {
  if (!MONGODB_URI) {
    console.error('MONGODB_URI is missing')
    process.exit(1)
  }

  await mongoose.connect(MONGODB_URI)
  console.log('Connected to MongoDB')

  // 1. Admin User
  const email = process.env.ADMIN_EMAIL || 'admin@rajahospital.in'
  const password = process.env.ADMIN_PASSWORD || 'Admin@1234'
  const passwordHash = await bcrypt.hash(password, 10)
  
  await AdminUser.deleteMany({})
  await AdminUser.create({ email, passwordHash, name: 'Admin User' })
  console.log('Admin user seeded')

  // 2. Hero
  await Hero.deleteMany({})
  await Hero.create({
    title: 'Compassionate Care',
    titleHighlight: 'You Can Trust',
    subtitle: '24/7 multi-specialty healthcare in Hyderabad — where expert medicine meets heartfelt compassion.',
    badge: '🚑 24/7 Emergency Care Available'
  })
  console.log('Hero seeded')

  // 3. About
  await About.deleteMany({})
  await About.create({
    heading: 'Trusted Care for Every Family',
    description: [
      'Raja Hospital has been Hyderabad\'s most trusted partner for over 15 years.',
      'Our team of specialists work around the clock to ensure you feel cared for.'
    ],
    stats: [
      { label: 'Years of Service', value: '15+' },
      { label: 'Patients Treated', value: '50,000+' },
      { label: 'Expert Doctors', value: '100+' }
    ]
  })
  console.log('About seeded')

  // 4. Services
  await Service.deleteMany({})
  await Service.insertMany([
    { title: 'General Medicine', description: 'Expert diagnosis and family care.', icon: '🩺', order: 1 },
    { title: 'Maternity Care', description: 'Complete prenatal and postnatal support.', icon: '🤱', order: 2 },
    { title: 'Emergency Care', description: '24/7 trauma and casualty ward.', icon: '🚑', order: 3 },
  ])
  console.log('Services seeded')

  // 5. Contact
  await ContactInfo.deleteMany({})
  await ContactInfo.create({
    phone: '+91-40-1234-5678',
    whatsapp: '+91-40-1234-5678',
    email: 'info@rajahospital.in',
    address: 'Raja Hospital, Hyderabad, Telangana – 500001',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.2451827!2d78.4399558!3d17.4366673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90d00a55401f%3A0xe7aa44a01d1aefe8!2sRaja%20Hospital!5e0!3m2!1sen!2sin!4v1711161234567!5m2!1sen!2sin'
  })
  console.log('Contact seeded')

  // 6. SEO
  await Seo.deleteMany({})
  await Seo.create({
    page: 'home',
    title: 'Raja Hospital – Compassionate Care You Can Trust | Hyderabad',
    description: 'Raja Hospital (రాజా హాస్పిటల్) in Hyderabad offers 24/7 multi-specialty healthcare including maternity, pediatrics, and emergency care.',
    keywords: 'hospital, hyderabad, health, maternity'
  })
  console.log('SEO seeded')

  console.log('All data seeded successfully!')
  process.exit(0)
}

seed().catch(err => {
  console.error(err)
  process.exit(1)
})
