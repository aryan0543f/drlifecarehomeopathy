'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { testimonials } from '@/lib/data'

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-canvas via-canvas-sage to-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-healing-light text-healing-emerald rounded-full text-sm font-semibold tracking-wide mb-4">
            VERIFIED PATIENT EXPERIENCES
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-4">
            Healing Stories from <span className="text-healing-emerald">Our Community</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Real patients, real recovery journeys. These testimonials reflect the compassionate care and lasting results that define Life Care Homeopathy.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative bg-canvas-pure p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-healing-emerald/10 group hover:scale-[1.02]"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-16 h-16 text-healing-emerald" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                {/* Avatar and Name */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center shadow-md`}>
                    <span className="text-xl font-heading font-bold text-healing-emerald">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xl font-heading font-bold text-text-primary">
                      {testimonial.name}
                    </h4>
                    <span className="inline-block px-3 py-1 bg-healing-light text-healing-emerald rounded-full text-xs font-semibold mt-1">
                      {testimonial.condition}
                    </span>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-warmth-amber text-warmth-amber" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-text-secondary leading-relaxed italic">
                  &ldquo;{testimonial.text}&rdquo;
                </blockquote>
              </div>

              {/* Verified Badge */}
              <div className="absolute bottom-6 right-6">
                <div className="flex items-center gap-1 text-xs text-healing-emerald font-semibold">
                  <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Verified Patient
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { number: '200+', label: 'Happy Patients' },
            { number: '95%', label: 'Success Rate' },
            { number: '8', label: 'Specialties' },
            { number: '100%', label: 'Natural Care' },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-canvas-pure p-6 rounded-2xl text-center shadow-md border border-healing-emerald/10"
            >
              <div className="text-3xl md:text-4xl font-heading font-bold text-healing-emerald mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-text-secondary font-semibold">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
