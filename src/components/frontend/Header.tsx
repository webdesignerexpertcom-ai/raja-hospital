'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { FaPhoneAlt, FaBars, FaTimes } from 'react-icons/fa'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Identity', href: '#about' },
    { name: 'Clinical', href: '#services' },
    { name: 'Advantage', href: '#whyus' },
    { name: 'Testimonials', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <header className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl transition-all duration-500 ${isScrolled ? 'top-4' : 'top-8'}`}>
      <div className={`glass-panel px-6 py-4 lg:px-10 flex items-center justify-between rounded-[2rem] border-white/40 dark:border-white/5 transition-all duration-500 ${isScrolled ? 'shadow-2xl shadow-primary/10 py-3' : ''}`}>
        <Link href="/" className="flex items-center gap-5 group">
          <div className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform duration-700">R</div>
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
               <span className="text-2xl font-black tracking-tighter text-foreground leading-none">Raja Hospital</span>
               <span className="text-sm font-black text-primary/40 leading-none">|</span>
               <span className="text-lg font-bold text-primary tracking-tight leading-none italic font-serif">రాజా హాస్పిటల్</span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground mt-2 opacity-60">Hyderabad · Center of Excellence</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map(link => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-all duration-300 relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <div className="h-6 w-[1px] bg-slate-200 dark:bg-white/10 mx-2" />
          <a href="tel:+914012345678" className="btn-premium px-6 py-2.5 text-xs">
            <FaPhoneAlt className="text-[10px]" /> Call Center
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden w-10 h-10 flex items-center justify-center text-foreground"
          onClick={() => setIsMenuOpen(true)}
        >
          <FaBars className="text-2xl" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-background/98 backdrop-blur-2xl z-[60] flex flex-col items-center justify-center gap-10 transition-all duration-700 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <button className="absolute top-10 right-10 text-foreground text-3xl" onClick={() => setIsMenuOpen(false)}>
          <FaTimes />
        </button>
        
        <div className="w-16 h-16 bg-primary text-white rounded-3xl flex items-center justify-center font-black text-3xl shadow-2xl shadow-primary/20 mb-4 transition-transform duration-700 hover:rotate-12">R</div>

        {navLinks.map(link => (
          <Link 
            key={link.name} 
            href={link.href} 
            className="text-3xl font-black text-foreground tracking-tighter hover:text-primary transition-all"
            onClick={() => setIsMenuOpen(false)}
          >
            {link.name}
          </Link>
        ))}
        
        <a href="tel:+914012345678" className="btn-premium px-10 py-5 text-lg mt-6">
          <FaPhoneAlt /> +91 40 1234 5678
        </a>
      </div>
    </header>
  )
}
