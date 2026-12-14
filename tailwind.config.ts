import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm, healing palette
        canvas: {
          DEFAULT: '#FAF9F6', // Warm Alabaster
          pure: '#FFFFFF',
          sage: '#F0F7F4', // Sage Mist
        },
        healing: {
          emerald: '#0F766E', // Deep Healing Emerald
          teal: '#115E59', // Botanical Teal
          sage: '#10B981', // Soft Sage Leaf
          light: '#D1FAE5', // Sage Light
        },
        warmth: {
          amber: '#D97706', // Sunlit Amber
          light: '#FEF3C7', // Marigold Light
        },
        text: {
          primary: '#1E293B', // Deep Charcoal Slate
          secondary: '#475569', // Muted Warm Slate
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.02em',
      },
      lineHeight: {
        relaxed: '1.65',
      },
    },
  },
  plugins: [],
}
export default config
