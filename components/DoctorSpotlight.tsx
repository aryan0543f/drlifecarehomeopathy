'use client'

import { motion } from 'framer-motion'
import { Award, Heart, Users, Sparkles, Video } from 'lucide-react'
import { clinicInfo } from '@/lib/data'

export default function DoctorSpotlight() {
  return (
    <section id="about" className="py-24 bg-canvas-pure">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="inline-block px-4 py-2 bg-warmth-light text-warmth-amber rounded-full text-sm font-semibold tracking-wide">
              MEET YOUR HEALING PARTNER
            </span>

            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary">
              <span className="text-healing-emerald">Dr. K. Anuradha</span>
              <br />
              <span className="text-2xl">MD (Homeopathy)</span>
            </h2>

            <div className="bg-healing-light p-4 rounded-xl border border-healing-emerald/20">
              <p className="text-sm text-healing-emerald leading-relaxed">
                <strong>Education:</strong> Bachelor&apos;s in Homeopathy, NTR University • Master&apos;s in Homeopathy, Rajiv Gandhi University
              </p>
              <div className="grid grid-cols-3 gap-4 mt-3 pt-3 border-t border-healing-emerald/20">
                <div className="text-center">
                  <div className="text-2xl font-heading font-bold text-healing-emerald">16+</div>
                  <div className="text-xs text-text-secondary">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-heading font-bold text-healing-emerald">10,000+</div>
                  <div className="text-xs text-text-secondary">Patients Treated</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-heading font-bold text-healing-emerald">2020</div>
                  <div className="text-xs text-text-secondary">Clinic Founded</div>
                </div>
              </div>
            </div>

            <p className="text-lg text-text-secondary leading-relaxed">
              Dr. Anuradha is not just a practitioner—she&apos;s a compassionate listener, a patient educator, and a trusted guide on your wellness journey. With 16 years of experience treating patients across the globe, she has established herself as a leading homeopathic physician with expertise in both in-clinic and online consultations.
            </p>

            <p className="text-text-secondary leading-relaxed">
              After working in corporate clinics and gaining extensive experience, Dr. Anuradha founded Life Care Homeopathy in 2020 to provide personalized constitutional care. Her approach combines deep homeopathic knowledge with practical lifestyle guidance, ensuring every patient feels heard, understood, and empowered.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-healing-light flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-healing-emerald" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-text-primary mb-1">
                    Personalized, Patient-Centric Care
                  </h4>
                  <p className="text-text-secondary">
                    Every consultation is unhurried. Dr. Anuradha takes the time to understand your complete health story, symptoms, emotions, and lifestyle.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-healing-light flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-healing-emerald" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-text-primary mb-1">
                    Expert in Online & Corporate Consultations
                  </h4>
                  <p className="text-text-secondary">
                    With extensive experience in telemedicine and corporate wellness programs, Dr. Anuradha provides accessible, high-quality care to patients across the globe.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-healing-light flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-healing-emerald" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-text-primary mb-1">
                    Proven Track Record with 10,000+ Patients
                  </h4>
                  <p className="text-text-secondary">
                    From fertility challenges to chronic conditions, Dr. Anuradha has successfully treated thousands of patients with high success rates and lasting results.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Women's Day Honor Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Honor Card */}
            <div className="bg-gradient-to-br from-warmth-light via-canvas-sage to-healing-light p-8 rounded-3xl shadow-xl border-2 border-warmth-amber/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-warmth-amber to-warmth-amber/70 flex items-center justify-center shadow-lg">
                  <Award className="w-7 h-7 text-canvas-pure" />
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-bold text-text-primary">
                    Women&apos;s Day Felicitation
                  </h3>
                  <p className="text-sm text-text-secondary">Community Health Champion</p>
                </div>
              </div>

              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  <strong className="text-healing-emerald">Dr. K. Anuradha</strong> was honored on Women&apos;s Day for her tireless campaigns raising awareness about <strong>women&apos;s health issues</strong> including menstrual health and nutrition.
                </p>
                <p>
                  She was recognized for conducting <strong className="text-healing-emerald">free health camps</strong> and making quality healthcare accessible to underprivileged communities across Tirupati and surrounding areas.
                </p>
                <p>
                  Through her interactive sessions blending modern medicine with constitutional homeopathy, Dr. Anuradha has empowered numerous women to take charge of their health and wellbeing.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-healing-emerald/20">
                <div className="flex flex-wrap gap-3">
                  <span className="px-3 py-1 bg-healing-emerald/10 text-healing-emerald rounded-full text-sm font-semibold">
                    Women&apos;s Health Advocate
                  </span>
                  <span className="px-3 py-1 bg-healing-emerald/10 text-healing-emerald rounded-full text-sm font-semibold">
                    Free Health Camps
                  </span>
                  <span className="px-3 py-1 bg-healing-emerald/10 text-healing-emerald rounded-full text-sm font-semibold">
                    Nutrition Awareness
                  </span>
                </div>
              </div>
            </div>

            {/* YouTube Channel Card */}
            <div className="bg-canvas-sage rounded-2xl overflow-hidden border border-healing-emerald/10 shadow-lg">
              <div className="aspect-video bg-gradient-to-br from-healing-emerald to-healing-teal relative">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/QGHbvPgSnMo"
                  title="Dr. K. Anuradha - Life Care Homeopathy"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0"
                ></iframe>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-healing-emerald flex items-center justify-center">
                    <Video className="w-5 h-5 text-canvas-pure" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-text-primary">
                      Health Education Videos
                    </h4>
                    <p className="text-sm text-text-secondary">
                      Learn about homeopathy & wellness
                    </p>
                  </div>
                </div>
                <p className="text-text-secondary text-sm mb-4">
                  Dr. Anuradha shares valuable health tips, treatment insights, and wellness guidance through educational videos. Stay informed about natural healing approaches and preventive care.
                </p>
                <a
                  href={clinicInfo.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-healing-emerald font-semibold hover:underline"
                >
                  Watch More Videos
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
