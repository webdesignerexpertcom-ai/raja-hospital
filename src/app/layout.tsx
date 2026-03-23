import type { Metadata } from 'next'
import { Poppins, Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/frontend/Header'
import Footer from '@/components/frontend/Footer'
import FloatingButtons from '@/components/frontend/FloatingButtons'
import MeshBackground from '@/components/frontend/MeshBackground'
import { Toaster } from 'react-hot-toast'
import connectDB from '@/lib/mongodb'
import Seo from '@/lib/models/Seo'

const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins' 
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
})

export async function generateMetadata(): Promise<Metadata> {
  try {
    await connectDB()
    const seo = await Seo.findOne({ page: 'home' })
    return {
      title: seo?.title || 'Raja Hospital | Compassionate Multi-Specialty Care',
      description: seo?.description || 'Leading healthcare provider in Hyderabad with 24/7 emergency services.',
      keywords: seo?.keywords || 'hospital, hyderabad, health, emergency',
    }
  } catch {
    return {
      title: 'Raja Hospital',
      description: '24/7 multi-specialty healthcare in Hyderabad.',
    }
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.variable} ${inter.variable} font-body overflow-x-hidden min-h-screen relative`}>
        <MeshBackground />
        <Header />
        <main className="relative z-10">{children}</main>
        <Footer />
        <FloatingButtons />
        <Toaster position="bottom-right" />
      </body>
    </html>
  )
}
