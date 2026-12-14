'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Moon, Hand, Zap, Activity, Droplet, Wind, Move, Heart,
  X, ArrowRight, Search
} from 'lucide-react'
import { treatments, categories } from '@/lib/data'
import { clinicInfo } from '@/lib/data'

const iconMap: Record<string, any> = {
  moon: Moon,
  hand: Hand,
  zap: Zap,
  activity: Activity,
  droplet: Droplet,
  wind: Wind,
  move: Move,
  heart: Heart,
}

export default function TreatmentExplorer() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedTreatment, setSelectedTreatment] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredTreatments = treatments.filter((treatment) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      treatment.category.toLowerCase().includes(selectedCategory)
    const matchesSearch =
      treatment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      treatment.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const categoryMap: Record<string, string> = {
    all: 'all',
    skin: 'skin & hair',
    nerves: 'nerves & pain',
    hormonal: 'hormonal & lifestyle',
    mind: 'mind & sleep',
  }

  return (
    <section id="treatments" className="py-24 bg-canvas-pure">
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
            SPECIALIZED HOMEOPATHIC CARE
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-4">
            Conditions We Treat with <span className="text-healing-emerald">Gentle Excellence</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Explore our 8 specialized treatment areas. Each condition receives personalized constitutional care targeting root causes.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search conditions or symptoms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-healing-emerald/20 focus:border-healing-emerald focus:outline-none transition-colors bg-canvas-sage text-text-primary"
            />
          </div>
        </motion.div>

        {/* Category Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                selectedCategory === category.id
                  ? 'bg-healing-emerald text-canvas-pure shadow-lg scale-105'
                  : 'bg-canvas-sage text-text-secondary hover:bg-healing-light hover:text-healing-emerald'
              }`}
            >
              {category.name}
              <span className="ml-2 text-xs opacity-75">({category.count})</span>
            </button>
          ))}
        </motion.div>

        {/* Treatment Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredTreatments.map((treatment, index) => {
              const Icon = iconMap[treatment.icon]
              return (
                <motion.div
                  key={treatment.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onClick={() => setSelectedTreatment(treatment)}
                  className={`group relative bg-gradient-to-br ${treatment.color} p-6 rounded-2xl cursor-pointer hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-healing-emerald`}
                >
                  <div className="flex flex-col h-full">
                    <div className="w-14 h-14 rounded-xl bg-canvas-pure shadow-md flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-healing-emerald" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-text-primary mb-2 group-hover:text-healing-emerald transition-colors">
                      {treatment.name}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed mb-4 flex-grow">
                      {treatment.description}
                    </p>
                    <div className="flex items-center text-healing-emerald font-semibold text-sm">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {filteredTreatments.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-text-secondary">No conditions found matching your search.</p>
          </div>
        )}
      </div>

      {/* Treatment Detail Modal */}
      <AnimatePresence>
        {selectedTreatment && (
          <TreatmentModal
            treatment={selectedTreatment}
            onClose={() => setSelectedTreatment(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

function TreatmentModal({ treatment, onClose }: { treatment: any; onClose: () => void }) {
  const Icon = iconMap[treatment.icon]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-text-primary/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-canvas-pure rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className={`bg-gradient-to-br ${treatment.color} p-8 rounded-t-3xl relative`}>
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-canvas-pure shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 text-text-primary" />
          </button>

          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-xl bg-canvas-pure shadow-md flex items-center justify-center flex-shrink-0">
              <Icon className="w-8 h-8 text-healing-emerald" />
            </div>
            <div>
              <span className="inline-block px-3 py-1 bg-canvas-pure/80 text-healing-emerald rounded-full text-xs font-semibold mb-2">
                {treatment.category}
              </span>
              <h3 className="text-3xl font-heading font-bold text-text-primary">
                {treatment.name}
              </h3>
              <p className="text-text-secondary mt-2">{treatment.description}</p>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {/* Symptoms Addressed */}
          <div>
            <h4 className="text-xl font-heading font-bold text-text-primary mb-3">
              Symptoms Addressed
            </h4>
            <ul className="grid gap-2">
              {treatment.symptoms.map((symptom: string, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-healing-emerald mt-2 flex-shrink-0" />
                  <span className="text-text-secondary">{symptom}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* How Homeopathy Helps */}
          <div className="bg-canvas-sage p-6 rounded-2xl">
            <h4 className="text-xl font-heading font-bold text-healing-emerald mb-3">
              How Homeopathy Helps
            </h4>
            <p className="text-text-secondary leading-relaxed">{treatment.homeopathyHelps}</p>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <a
              href={clinicInfo.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-healing-emerald text-canvas-pure px-6 py-4 rounded-xl font-bold hover:bg-healing-teal transition-all shadow-lg"
            >
              <ArrowRight className="w-5 h-5" />
              Consult Dr. Anuradha
            </a>
            <a
              href={`tel:${clinicInfo.contact.phone}`}
              className="flex-1 inline-flex items-center justify-center gap-2 border-2 border-healing-emerald text-healing-emerald px-6 py-4 rounded-xl font-bold hover:bg-healing-emerald hover:text-canvas-pure transition-all"
            >
              Call Now
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
