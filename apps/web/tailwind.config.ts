import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base:     '#080808',
          surface:  '#0f0f0f',
          elevated: '#161616',
          border:   '#1f1f1f',
        },
        text: {
          primary:   '#F5F5F5',
          secondary: '#A0A0A0',
          muted:     '#555555',
        },
        accent: {
          DEFAULT: '#6366F1',
          light:   '#818CF8',
          dim:     '#312e81',
        },
        success: '#22C55E',
        warning: '#F59E0B',
        error:   '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        card: '16px',
        pill: '999px',
      },
      boxShadow: {
        glow:  '0 0 40px -8px rgba(99,102,241,0.35)',
        card:  '0 1px 0 0 rgba(255,255,255,0.06) inset',
        badge: '0 4px 24px rgba(0,0,0,0.5)',
      },
      backgroundImage: {
        'hero-glow':  'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.15), transparent)',
        'card-shine': 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 60%)',
      },
    },
  },
  plugins: [],
}
export default config
