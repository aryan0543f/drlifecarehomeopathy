'use client'

import { motion } from 'framer-motion'
import { Leaf, Target, Heart, Sparkles, Shield, Users } from 'lucide-react'

export default function WhyHomeopathy() {
  const benefits = [
    {
      icon: Leaf,
      title: 'Natural & Safe',
      description: 'Gentle remedies from botanical sources with zero side effects, safe for all ages from infants to elderly.',
      color: 'from-green-50 to-emerald-50'
    },
    {
      icon: Target,
      title: 'Root-Cause Treatment',
      description: 'Unlike symptom suppression, homeopathy addresses underlying imbalances for lasting recovery.',
      color: 'from-blue-50 to-cyan-50'
    },
    {
      icon: Heart,
      title: 'Holistic Wellness',
      description: 'Treats the whole person—physical, mental, and emotional health—not just isolated symptoms.',
      color: 'from-pink-50 to-rose-50'
    },
    {
      icon: Shield,
      title: 'Non-Addictive',
      description: 'No dependency or tolerance. Remedies gently stimulate your body\'s own healing mechanisms.',
      color: 'from-violet-50 to-purple-50'
    },
    {
      icon: Sparkles,
      title: 'Personalized Care',
      description: 'Constitutional prescriptions tailored to your unique symptoms, temperament, and health history.',
      color: 'from-amber-50 to-yellow-50'
    },
    {
      icon: Users,
      title: 'Complementary',
      description: 'Works safely alongside conventional medicine. Gradual reduction of other medications under guidance.',
      color: 'from-teal-50 to-cyan-50'
    }
  ]

  const howItWorks = [
    {
      step: '1',
      title: 'Detailed Consultation',
      description: 'Dr. Anuradha listens carefully to your complete health story, symptoms, lifestyle, and emotional state.'
    },
    {
      step: '2',
      title: 'Constitutional Analysis',
      description: 'Your unique symptom pattern is matched to the most appropriate homeopathic remedy from thousands of options.'
    },
    {
      step: '3',
      title: 'Personalized Treatment',
      description: 'Receive customized remedies with clear dosage instructions, plus practical diet and lifestyle guidance.'
    },
    {
      step: '4',
      title: 'Progressive Monitoring',
      description: 'Regular follow-ups track your healing journey. Remedies are adjusted as your body responds and recovers.'
    }
  ]

  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-br from-canvas-sage via-canvas to-canvas-pure">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-healing-light text-healing-emerald rounded-full text-sm font-semibold tracking-wide mb-4">
            THE HOMEOPATHIC ADVANTAGE
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-4">
            Why Choose <span className="text-healing-emerald">Homeopathy</span>?
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Homeopathy is a time-tested, evidence-based system that treats you as a whole person, not just a collection of symptoms.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-gradient-to-br ${benefit.color} p-6 rounded-2xl hover:shadow-xl transition-all duration-300 hover:scale-105 border border-healing-emerald/10`}
              >
                <div className="w-12 h-12 rounded-xl bg-canvas-pure shadow-md flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-healing-emerald" />
                </div>
                <h3 className="text-xl font-heading font-bold text-text-primary mb-2">
                  {benefit.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* How It Works Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-warmth-light text-warmth-amber rounded-full text-sm font-semibold tracking-wide mb-4">
            YOUR HEALING JOURNEY
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-4">
            How <span className="text-healing-emerald">Homeopathy Works</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            A transparent, collaborative process designed to understand you deeply and heal you completely.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-healing-emerald via-healing-sage to-healing-emerald transform -translate-x-1/2" />

            <div className="space-y-12">
              {howItWorks.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className="flex-1 bg-canvas-pure p-6 rounded-2xl shadow-lg border border-healing-emerald/10">
                    <h3 className="text-2xl font-heading font-bold text-text-primary mb-2">
                      {step.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Step Number */}
                  <div className="hidden lg:flex w-16 h-16 rounded-full bg-gradient-to-br from-healing-emerald to-healing-teal text-canvas-pure flex-shrink-0 items-center justify-center text-2xl font-heading font-bold shadow-lg">
                    {step.step}
                  </div>

                  {/* Mobile Step Number */}
                  <div className="lg:hidden w-12 h-12 rounded-full bg-gradient-to-br from-healing-emerald to-healing-teal text-canvas-pure flex-shrink-0 flex items-center justify-center text-xl font-heading font-bold shadow-lg">
                    {step.step}
                  </div>

                  {/* Spacer for alignment */}
                  <div className="hidden lg:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Diet & Diagnostics Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="mt-20 bg-gradient-to-br from-healing-emerald to-healing-teal p-8 md:p-12 rounded-3xl shadow-2xl text-center"
        >
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-canvas-pure mb-4">
            Personalized Diet + Root-Cause Diagnostics
          </h3>
          <p className="text-canvas-pure/90 text-lg leading-relaxed max-w-3xl mx-auto mb-6">
            Dr. Anuradha doesn&apos;t just prescribe remedies. She takes the time to explain exactly what dietary changes will accelerate your healing, and recommends simple diagnostic tests to understand your body&apos;s baseline and track measurable improvements throughout treatment.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-canvas-pure font-semibold">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-warmth-light" />
              <span>Comprehensive Diet Plans</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-warmth-light" />
              <span>Targeted Lab Test Guidance</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-warmth-light" />
              <span>Progress Tracking & Adjustments</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
