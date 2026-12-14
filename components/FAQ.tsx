'use client'

import { useState } from 'react'

import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { faqs } from '@/lib/data'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 bg-canvas-sage">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-healing-light text-healing-emerald rounded-full text-sm font-semibold tracking-wide mb-4">
            COMMON QUESTIONS ANSWERED
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-4">
            Frequently Asked <span className="text-healing-emerald">Questions</span>
          </h2>
          <p className="text-lg text-text-secondary">
            Everything you need to know about starting your healing journey with homeopathy
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full bg-canvas-pure p-6 rounded-2xl text-left hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-healing-emerald/20"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg md:text-xl font-heading font-bold text-text-primary pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-healing-light flex items-center justify-center">
                    {openIndex === index ? (
                      <Minus className="w-5 h-5 text-healing-emerald" />
                    ) : (
                      <Plus className="w-5 h-5 text-healing-emerald" />
                    )}
                  </div>
                </div>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-text-secondary leading-relaxed mt-4 pt-4 border-t border-healing-emerald/10">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center bg-canvas-pure p-8 rounded-2xl border border-healing-emerald/10"
        >
          <h3 className="text-2xl font-heading font-bold text-text-primary mb-3">
            Still have questions?
          </h3>
          <p className="text-text-secondary mb-6">
            Dr. Anuradha is happy to answer any concerns during your consultation
          </p>
          <a
            href="#appointment"
            className="inline-flex items-center gap-2 bg-healing-emerald text-canvas-pure px-8 py-4 rounded-full font-semibold hover:bg-healing-teal transition-all shadow-lg hover:scale-105"
          >
            Book a Free Consultation Call
          </a>
        </motion.div>
      </div>
    </section>
  )
}
