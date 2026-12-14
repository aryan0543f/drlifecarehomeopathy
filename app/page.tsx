import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TreatmentExplorer from '@/components/TreatmentExplorer'
import WhyHomeopathy from '@/components/WhyHomeopathy'
import DoctorSpotlight from '@/components/DoctorSpotlight'
import Testimonials from '@/components/Testimonials'
import CommunityImpact from '@/components/CommunityImpact'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <TreatmentExplorer />
      <WhyHomeopathy />
      <DoctorSpotlight />
      <Testimonials />
      <CommunityImpact />
      <FAQ />
      <Footer />
    </main>
  )
}
