'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MessageCircle, Calendar } from 'lucide-react'
import { clinicInfo } from '@/lib/data'

export default function Hero() {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-canvas-sage via-canvas to-canvas-sage pt-20 pb-32">
      {/* Subtle organic background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="leaf-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M40 10C30 10 25 15 25 25C25 35 30 40 40 55C50 40 55 35 55 25C55 15 50 10 40 10Z" fill="#0F766E" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#leaf-pattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.15 }}
            className="space-y-8"
          >
            <motion.div variants={fadeUpVariants} transition={{ duration: 0.6 }}>
              <span className="inline-block px-4 py-2 bg-healing-light text-healing-emerald rounded-full text-sm font-semibold tracking-wide">
                TIRUPATI&apos;S TRUSTED HOLISTIC CLINIC • PERSONALIZED HOMEOPATHY
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUpVariants}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-text-primary leading-tight"
            >
              Gentle, Root-Cause Healing for a{' '}
              <span className="text-healing-emerald">Healthier, Happier You</span>
            </motion.h1>

            <motion.p
              variants={fadeUpVariants}
              transition={{ duration: 0.6 }}
              className="text-lg md:text-xl text-text-secondary leading-relaxed"
            >
              At <strong className="text-healing-emerald">Life Care Homeopathy</strong>, Dr. K. Anuradha combines compassionate listening, personalized constitutional remedies, and practical diet guidance to help you recover naturally.
            </motion.p>

            <motion.div
              variants={fadeUpVariants}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#appointment"
                className="inline-flex items-center gap-2 bg-healing-emerald text-canvas-pure px-8 py-4 rounded-full font-semibold text-lg hover:bg-healing-teal transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Calendar className="w-5 h-5" />
                Book an Appointment
              </a>
              <a
                href={clinicInfo.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-canvas-pure text-healing-emerald px-8 py-4 rounded-full font-semibold text-lg border-2 border-healing-emerald hover:bg-healing-emerald hover:text-canvas-pure transition-all shadow-md"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 pt-4"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-healing-sage to-healing-light border-2 border-canvas-pure flex items-center justify-center text-healing-emerald font-bold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 fill-warmth-amber" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-text-secondary mt-1">
                  <strong className="text-text-primary">200+ patients</strong> trust Dr. Anuradha
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Interactive Appointment Card */}
          <motion.div
            id="appointment"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <AppointmentCard />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function AppointmentCard() {
  const [consultationType, setConsultationType] = useState<'clinic' | 'online'>('clinic')

  return (
    <div className="bg-canvas-pure rounded-3xl shadow-2xl p-8 border border-healing-emerald/10">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-healing-light flex items-center justify-center">
          <Calendar className="w-6 h-6 text-healing-emerald" />
        </div>
        <div>
          <h3 className="text-xl font-heading font-bold text-text-primary">Quick Appointment</h3>
          <p className="text-sm text-text-secondary">Get personalized care today</p>
        </div>
      </div>

      <form className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-text-primary mb-2">
            Your Health Concern
          </label>
          <select className="w-full px-4 py-3 rounded-xl border-2 border-healing-emerald/20 focus:border-healing-emerald focus:outline-none transition-colors bg-canvas-sage">
            <option value="">Select a condition...</option>
            <option value="insomnia">Insomnia / Sleep Issues</option>
            <option value="vitiligo">Vitiligo / Skin Pigmentation</option>
            <option value="neuralgia">Trigeminal Neuralgia</option>
            <option value="thyroid">Thyroid / Hypothyroidism</option>
            <option value="psoriasis">Psoriasis</option>
            <option value="asthma">Asthma</option>
            <option value="cervical">Cervical Spondylitis</option>
            <option value="anxiety">Anxiety / Stress</option>
            <option value="other">Other Condition</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-primary mb-2">
            Consultation Type
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setConsultationType('clinic')}
              className={`px-4 py-3 rounded-xl border-2 font-semibold transition-all ${
                consultationType === 'clinic'
                  ? 'border-healing-emerald bg-healing-light text-healing-emerald'
                  : 'border-healing-emerald/20 hover:border-healing-emerald hover:bg-canvas-sage text-text-primary'
              }`}
            >
              In-Clinic Visit
            </button>
            <button
              type="button"
              onClick={() => setConsultationType('online')}
              className={`px-4 py-3 rounded-xl border-2 font-semibold transition-all ${
                consultationType === 'online'
                  ? 'border-healing-emerald bg-healing-light text-healing-emerald'
                  : 'border-healing-emerald/20 hover:border-healing-emerald hover:bg-canvas-sage text-text-primary'
              }`}
            >
              Online Consult
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-primary mb-2">
            Preferred Time
          </label>
          <select className="w-full px-4 py-3 rounded-xl border-2 border-healing-emerald/20 focus:border-healing-emerald focus:outline-none transition-colors bg-canvas-sage">
            <option value="">Choose a time slot...</option>
            <option value="morning">Morning (9 AM - 12 PM)</option>
            <option value="afternoon">Afternoon (2 PM - 5 PM)</option>
            <option value="evening">Evening (5 PM - 8 PM)</option>
          </select>
        </div>

        <a
          href={clinicInfo.contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 bg-healing-emerald text-canvas-pure px-6 py-4 rounded-xl font-bold text-lg hover:bg-healing-teal transition-all shadow-lg hover:shadow-xl"
        >
          <MessageCircle className="w-5 h-5" />
          Send WhatsApp Request
        </a>

        <div className="text-center pt-2">
          <a href={`tel:${clinicInfo.contact.phone}`} className="inline-flex items-center gap-2 text-healing-emerald font-semibold hover:underline">
            <Phone className="w-4 h-4" />
            Or Call: {clinicInfo.contact.phone}
          </a>
        </div>
      </form>
    </div>
  )
}
