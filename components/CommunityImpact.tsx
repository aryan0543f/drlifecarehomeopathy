'use client'

import { motion } from 'framer-motion'
import { Heart, Users, Megaphone, Handshake } from 'lucide-react'

export default function CommunityImpact() {
  const impacts = [
    {
      icon: Megaphone,
      title: 'Health Awareness Campaigns',
      description: 'Leading educational initiatives on menstrual health, nutrition, and preventive care across Tirupati communities.'
    },
    {
      icon: Heart,
      title: 'Free Medical Camps',
      description: 'Regular free health camps providing consultations and care to underprivileged communities who lack access to quality healthcare.'
    },
    {
      icon: Users,
      title: 'Women\'s Health Empowerment',
      description: 'Specialized programs addressing women\'s health concerns through interactive sessions blending modern medicine with homeopathy.'
    },
    {
      icon: Handshake,
      title: 'Accessible Healthcare',
      description: 'Making gentle, effective homeopathic treatment available and affordable for everyone, regardless of economic background.'
    }
  ]

  return (
    <section id="community" className="py-24 bg-canvas-pure">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-warmth-light text-warmth-amber rounded-full text-sm font-semibold tracking-wide mb-4">
            GIVING BACK TO OUR COMMUNITY
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-4">
            Beyond the Clinic: <span className="text-healing-emerald">Community Health Impact</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Dr. K. Anuradha believes healthcare is a right, not a privilege. Through awareness campaigns, free health camps, and educational outreach, we&apos;re working to build a healthier Tirupati.
          </p>
        </motion.div>

        {/* Impact Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {impacts.map((impact, index) => {
            const Icon = impact.icon
            return (
              <motion.div
                key={impact.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-canvas-sage to-healing-light p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-healing-emerald/10"
              >
                <div className="w-14 h-14 rounded-xl bg-canvas-pure shadow-md flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-healing-emerald" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-text-primary mb-3">
                  {impact.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {impact.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Featured Recognition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-warmth-amber to-warmth-amber/80 p-10 md:p-14 rounded-3xl shadow-2xl text-center relative overflow-hidden"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-canvas-pure/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-canvas-pure/10 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <div className="inline-block p-4 bg-canvas-pure/20 rounded-full mb-6">
              <Heart className="w-12 h-12 text-canvas-pure" />
            </div>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-canvas-pure mb-4">
              Honored for Community Service Excellence
            </h3>
            <p className="text-canvas-pure/90 text-lg leading-relaxed max-w-3xl mx-auto mb-6">
              Dr. K. Anuradha&apos;s dedication to women&apos;s health awareness and free healthcare access was recognized with a special felicitation on Women&apos;s Day, celebrating her impact in empowering countless women and families across the region.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-canvas-pure font-semibold">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-canvas-pure" />
                <span>Women&apos;s Health Champion</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-canvas-pure" />
                <span>Free Health Camp Organizer</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-canvas-pure" />
                <span>Nutrition Awareness Advocate</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
