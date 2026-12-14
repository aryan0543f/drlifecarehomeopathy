'use client'

import { MapPin, Phone, Mail, Heart, Youtube, Instagram, Facebook } from 'lucide-react'
import { clinicInfo } from '@/lib/data'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-healing-emerald to-healing-teal text-canvas-pure pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Clinic Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <svg width="40" height="40" viewBox="0 0 48 48">
                <path
                  d="M24 10C19 10 16 13 16 18C16 23 19 26 24 33C29 26 32 23 32 18C32 13 29 10 24 10Z"
                  stroke="white"
                  strokeWidth="2"
                  fill="none"
                />
                <line x1="24" y1="16" x2="24" y2="26" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="19" y1="21" x2="29" y2="21" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <div>
                <h3 className="text-xl font-heading font-bold">{clinicInfo.name}</h3>
                <p className="text-sm text-canvas-pure/80">{clinicInfo.doctor.name}</p>
              </div>
            </div>
            <p className="text-canvas-pure/90 text-sm leading-relaxed">
              Compassionate homeopathic care for chronic conditions. Natural healing with personalized treatment plans.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'About Dr. Anuradha', href: '#about' },
                { name: 'Treatments', href: '#treatments' },
                { name: 'Patient Stories', href: '#testimonials' },
                { name: 'Community Impact', href: '#community' },
                { name: 'Book Appointment', href: '#appointment' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-canvas-pure/80 hover:text-warmth-light transition-colors inline-flex items-center gap-1"
                  >
                    <span className="w-1 h-1 rounded-full bg-warmth-light" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-canvas-pure/90">
                  {clinicInfo.contact.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a
                  href={`tel:${clinicInfo.contact.phone}`}
                  className="text-sm text-canvas-pure/90 hover:text-warmth-light transition-colors"
                >
                  {clinicInfo.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={clinicInfo.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-canvas-pure/10 hover:bg-canvas-pure/20 px-4 py-2 rounded-full text-sm font-semibold transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Office Hours & Social */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Clinic Hours</h4>
            <div className="text-sm text-canvas-pure/90 space-y-2 mb-6">
              <p>Monday - Saturday</p>
              <p className="font-semibold">9:00 AM - 1:00 PM</p>
              <p className="font-semibold">5:00 PM - 8:00 PM</p>
              <p className="text-canvas-pure/70">Sunday: By Appointment</p>
            </div>

            <div>
              <h5 className="font-semibold mb-3">Follow Us</h5>
              <div className="flex items-center gap-3">
                <a
                  href={clinicInfo.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-canvas-pure/10 hover:bg-canvas-pure/20 flex items-center justify-center transition-all hover:scale-110"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href={clinicInfo.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-canvas-pure/10 hover:bg-canvas-pure/20 flex items-center justify-center transition-all hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={clinicInfo.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-canvas-pure/10 hover:bg-canvas-pure/20 flex items-center justify-center transition-all hover:scale-110"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Map Embed */}
        <div className="mb-12">
          <div className="bg-canvas-pure/10 p-4 rounded-2xl">
            <h4 className="text-lg font-heading font-bold mb-4">Find Us</h4>
            <a
              href={clinicInfo.contact.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-canvas-sage rounded-xl overflow-hidden hover:shadow-xl transition-all group"
            >
              <div className="aspect-video bg-gradient-to-br from-healing-sage to-healing-light flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-healing-emerald mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p className="text-healing-emerald font-semibold">Click to Open in Google Maps</p>
                  <p className="text-sm text-text-secondary mt-1">{clinicInfo.contact.address}</p>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-canvas-pure/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-canvas-pure/80 text-center md:text-left">
              © {currentYear} {clinicInfo.name}. All rights reserved.
            </p>
            <p className="text-sm text-canvas-pure/80 flex items-center gap-2">
              Made with <Heart className="w-4 h-4 fill-warmth-light text-warmth-light" /> for natural healing
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
