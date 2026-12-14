'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone, MapPin } from 'lucide-react'
import { clinicInfo } from '@/lib/data'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'About Dr. Anuradha', href: '#about' },
    { name: 'Treatments', href: '#treatments' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Patient Stories', href: '#testimonials' },
    { name: 'Community Impact', href: '#community' },
  ]

  return (
    <>
      {/* Top Wellness Bar */}
      <div className="bg-healing-emerald text-canvas-pure py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center md:justify-between gap-3 md:gap-6">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>Lingeswara Nagar, Tirupati</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <a href={`tel:${clinicInfo.contact.phone}`} className="hover:text-warmth-light transition-colors">
              Call / WhatsApp: {clinicInfo.contact.phone}
            </a>
          </div>
          <div className="hidden lg:block">
            <span className="text-healing-light">Holistic & Side-Effect-Free Care</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glassmorphic shadow-lg border-b border-healing-emerald/10'
            : 'bg-canvas-pure'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="relative">
                <svg width="48" height="48" viewBox="0 0 48 48" className="transition-transform group-hover:scale-105">
                  {/* Healing leaf and cross mark */}
                  <path
                    d="M24 8C18 8 14 12 14 18C14 24 18 28 24 36C30 28 34 24 34 18C34 12 30 8 24 8Z"
                    fill="#0F766E"
                    opacity="0.2"
                  />
                  <path
                    d="M24 10C19 10 16 13 16 18C16 23 19 26 24 33C29 26 32 23 32 18C32 13 29 10 24 10Z"
                    stroke="#0F766E"
                    strokeWidth="2"
                    fill="none"
                  />
                  <line x1="24" y1="16" x2="24" y2="26" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="19" y1="21" x2="29" y2="21" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-heading font-bold text-healing-emerald tracking-tightest">
                  Life Care Homeopathy
                </span>
                <span className="text-xs text-text-secondary">Dr. K. Anuradha</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8 ml-auto">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-text-secondary hover:text-healing-emerald transition-colors font-medium"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#appointment"
                className="bg-healing-emerald text-canvas-pure px-6 py-3 rounded-full font-semibold hover:bg-healing-teal transition-all shadow-md hover:shadow-lg hover:scale-105"
              >
                Book Consultation
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-canvas-sage transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-healing-emerald" />
              ) : (
                <Menu className="w-6 h-6 text-healing-emerald" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden pb-6 animate-fade-up">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-text-secondary hover:text-healing-emerald transition-colors font-medium py-2"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="#appointment"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="bg-healing-emerald text-canvas-pure px-6 py-3 rounded-full font-semibold text-center hover:bg-healing-teal transition-all shadow-md"
                >
                  Book Consultation
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  )
}
