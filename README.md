# Life Care Homeopathy - Modern Clinic Website

A modern, calming, and high-trust clinic website for **Life Care Homeopathy** (Dr. K. Anuradha, Tirupati) built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and Lucide Icons.

## 🌿 Features

- **Warm & Healing Design**: Botanical color palette with calming emerald and sage tones
- **8 Specialized Treatment Areas**: Interactive condition explorer with detailed modals
- **Authentic Patient Stories**: Real testimonials with verified badges
- **Doctor Spotlight**: Highlighting Dr. Anuradha's Women's Day felicitation and community impact
- **Interactive Appointment Card**: Quick booking with WhatsApp integration
- **FAQ Accordion**: Common questions answered with smooth animations
- **Fully Responsive**: Perfect experience on mobile, tablet, and desktop
- **Smooth Animations**: Gentle Framer Motion transitions throughout
- **Accessibility**: WCAG AA+ compliant with high contrast text

## 🎨 Design Philosophy

The design radiates **calmness, warmth, optimism, and clinical trustworthiness**:

### Color Palette
- **Canvas**: Warm Alabaster (#FAF9F6), Pure White (#FFFFFF), Sage Mist (#F0F7F4)
- **Healing**: Deep Emerald (#0F766E), Botanical Teal (#115E59), Soft Sage (#10B981)
- **Warmth**: Sunlit Amber (#D97706), Marigold Light (#FEF3C7)
- **Text**: Deep Charcoal (#1E293B), Muted Slate (#475569)

### Typography
- **Headings**: Plus Jakarta Sans (warm, humane curves)
- **Body**: Inter (16px base, 1.65 line height)
- **Tight tracking**: -0.02em for headings

## 📋 Clinic Information

### Dr. K. Anuradha
- **Title**: Homeopathic Physician
- **Honors**: Felicitated on Women's Day for women's health & nutrition awareness campaigns
- **Community Impact**: Free health camps for underprivileged communities

### Contact Details
- **Address**: D.No. 258, Lingeswara Nagar, Bairagi Pattedha, Tirupati, Andhra Pradesh
- **Phone/WhatsApp**: +91 9392346967

### Specializations (8 Core Areas)
1. Insomnia (Sleep & stress management)
2. Vitiligo (Skin pigmentation care)
3. Trigeminal Neuralgia (Nerve pain relief)
4. Underactive Thyroid (Hormonal balance)
5. Psoriasis (Autoimmune skin care)
6. Asthma (Respiratory immunity)
7. Cervical Spondylitis (Neck & posture)
8. Anxiety Neurosis (Emotional stability)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd drlifecarehomeopathy
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

   If you encounter peer dependency issues, use:
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
drlifecarehomeopathy/
├── app/
│   ├── globals.css          # Global styles & Tailwind directives
│   ├── layout.tsx            # Root layout with metadata
│   └── page.tsx              # Main homepage
├── components/
│   ├── Navbar.tsx            # Sticky navbar with logo & CTA
│   ├── Hero.tsx              # Hero section with appointment card
│   ├── TreatmentExplorer.tsx # 8 conditions with modal details
│   ├── WhyHomeopathy.tsx     # Benefits & how it works
│   ├── DoctorSpotlight.tsx   # Dr. Anuradha profile & honors
│   ├── Testimonials.tsx      # Patient reviews grid
│   ├── CommunityImpact.tsx   # Social impact section
│   ├── FAQ.tsx               # Accordion with common questions
│   └── Footer.tsx            # Contact info & map
├── lib/
│   └── data.ts               # All clinic data, testimonials, FAQs
├── public/                   # Static assets (if needed)
├── tailwind.config.ts        # Tailwind theme customization
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies
```

## 🎭 Components Overview

### Navbar
- Sticky glassmorphic header
- Mobile-responsive hamburger menu
- Quick access CTA button

### Hero
- Uplifting headline with gradient backdrop
- Primary & secondary CTAs
- Interactive appointment booking card

### Treatment Explorer
- Searchable & filterable condition grid
- Click-to-reveal detailed modals
- Symptoms, benefits, and direct consultation links

### Why Homeopathy
- 6 benefit cards with icons
- 4-step treatment journey
- Personalized diet & diagnostics callout

### Doctor Spotlight
- Personal approach highlights
- Women's Day honor card
- YouTube channel integration (graceful fallback)

### Testimonials
- 4 real patient reviews
- Verified badges
- Summary statistics

### Community Impact
- 4 impact areas
- Featured recognition banner

### FAQ
- Smooth accordion animation
- 6 common questions
- "Still have questions?" CTA

### Footer
- Contact information
- Google Maps link
- Clinic hours
- Social media links

## 🔧 Customization

### Update Clinic Data
Edit `lib/data.ts` to modify:
- Contact information
- Treatments and conditions
- Testimonials
- FAQ items
- Social media links

### Change Colors
Edit `tailwind.config.ts` to customize the color palette while maintaining the warm healing aesthetic.

### Modify Content
All text content is in the respective component files for easy editing.

## 🌐 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project to Vercel
3. Deploy automatically

### Other Platforms
The site can be deployed to any Next.js-compatible hosting:
- Netlify
- AWS Amplify
- Digital Ocean
- Railway

## ✅ Quality Checklist

- ✅ Zero broken external embeds (all icons are inline SVG or Lucide)
- ✅ 100% responsive design
- ✅ WCAG AA+ text contrast
- ✅ Smooth, breathing animations (0.6s duration)
- ✅ WhatsApp integration for instant bookings
- ✅ All authentic clinic data preserved
- ✅ Graceful fallbacks for external content
- ✅ No horizontal overflow on any device

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

This is a custom clinic website. For updates or modifications, contact the development team.

## 📄 License

© 2024 Life Care Homeopathy. All rights reserved.

---

**Made with 💚 for natural healing and community wellness**

For support or inquiries: +91 9392346967
