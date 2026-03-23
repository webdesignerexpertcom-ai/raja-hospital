'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-blue text-white rounded-lg flex items-center justify-center font-bold text-xl">R</div>
          <div className="flex flex-col">
            <span className={`text-xl font-bold leading-tight ${isScrolled ? 'text-brand-blue' : 'text-white'}`}>Raja Hospital</span>
            <span className={`text-[10px] uppercase tracking-widest ${isScrolled ? 'text-brand-teal' : 'text-brand-teal'}`}>రాజా హాస్పిటల్ · Hyderabad</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {['About', 'Services', 'Why Us', 'Reviews', 'Gallery', 'Contact'].map(item => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '')}`} 
              className={`font-medium transition-colors hover:text-brand-teal ${isScrolled ? 'text-brand-dark' : 'text-white'}`}
            >
              {item}
            </Link>
          ))}
          <a href="tel:+914012345678" className="btn-primary py-2.5 px-6 text-sm">📞 Call Now</a>
        </nav>

        {/* Mobile Hamburger */}
        <button 
          className="lg:hidden flex flex-col gap-1.5"
          onClick={() => setIsMenuOpen(true)}
        >
          <span className={`w-6 h-0.5 ${isScrolled ? 'bg-brand-dark' : 'bg-white'}`}></span>
          <span className={`w-6 h-0.5 ${isScrolled ? 'bg-brand-dark' : 'bg-white'}`}></span>
          <span className={`w-6 h-0.5 ${isScrolled ? 'bg-brand-dark' : 'bg-white'}`}></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-brand-dark/95 z-[60] flex flex-col items-center justify-center gap-8 transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button className="absolute top-8 right-8 text-white text-3xl" onClick={() => setIsMenuOpen(false)}>✕</button>
        {['About', 'Services', 'Why Us', 'Reviews', 'Gallery', 'Contact'].map(item => (
          <Link key={item} href={`#${item.toLowerCase().replace(' ', '')}`} className="text-white text-2xl font-bold" onClick={() => setIsMenuOpen(false)}>{item}</Link>
        ))}
        <a href="tel:+914012345678" className="text-brand-teal text-xl font-bold">📞 +91-40-1234-5678</a>
        <Link href="#contact" className="btn-primary" onClick={() => setIsMenuOpen(false)}>Book Appointment</Link>
      </div>
    </header>
  )
}
