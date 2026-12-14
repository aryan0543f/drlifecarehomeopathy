import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Life Care Homeopathy - Dr. K. Anuradha | Tirupati Homeopathic Clinic',
  description: 'Gentle, root-cause healing for chronic conditions. Dr. K. Anuradha offers personalized homeopathic treatment for Insomnia, Vitiligo, Thyroid, Psoriasis, Asthma, and more in Tirupati.',
  keywords: 'homeopathy Tirupati, Dr. K. Anuradha, homeopathic doctor, holistic treatment, natural healing, thyroid treatment, skin conditions, anxiety treatment',
  openGraph: {
    title: 'Life Care Homeopathy - Personalized Holistic Care',
    description: 'Compassionate homeopathic treatment by Dr. K. Anuradha in Tirupati',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  )
}
