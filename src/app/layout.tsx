import type { Metadata } from 'next'
import { Poppins, Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/frontend/Header'
import Footer from '@/components/frontend/Footer'
import FloatingButtons from '@/components/frontend/FloatingButtons'
import { Toaster } from 'react-hot-toast'
import connectDB from '@/lib/mongodb'
import Seo from '@/lib/models/Seo'

const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['400', '600', '700', '800'],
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
      title: seo?.title || 'Raja Hospital – Compassionate Care You Can Trust',
      description: seo?.description || '24/7 multi-specialty healthcare in Hyderabad.',
      keywords: seo?.keywords || 'hospital, hyderabad, maternity, emergency',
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
      <body className={`${poppins.variable} ${inter.variable} font-body`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
        <Toaster position="bottom-right" />
      </body>
    </html>
  )
}
