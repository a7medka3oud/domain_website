/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#07111F',
          deep: '#0E1B2E',
          mid: '#0A162A',
        },
        ice: '#EAF0F6',
        slate: '#7C8A96',
        cyan: {
          accent: '#4DE1FF',
          glow: 'rgba(77,225,255,0.15)',
        },
        gold: {
          DEFAULT: '#D6B25E',
          muted: 'rgba(214,178,94,0.15)',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(2.5rem, 6vw, 5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'h1': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'h2': ['clamp(1.5rem, 3vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'h3': ['clamp(1.125rem, 2vw, 1.5rem)', { lineHeight: '1.3' }],
      },
      backgroundImage: {
        'grid-navy': `
          linear-gradient(rgba(77,225,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(77,225,255,0.03) 1px, transparent 1px)
        `,
        'glow-cyan': 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(77,225,255,0.12) 0%, transparent 70%)',
        'glow-gold': 'radial-gradient(ellipse 40% 30% at 50% 50%, rgba(214,178,94,0.1) 0%, transparent 70%)',
        'card-shine': 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 50%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      boxShadow: {
        'card': '0 1px 1px rgba(0,0,0,0.3), 0 4px 20px rgba(0,0,0,0.4)',
        'card-hover': '0 0 0 1px rgba(77,225,255,0.3), 0 8px 40px rgba(77,225,255,0.08)',
        'gold-glow': '0 0 30px rgba(214,178,94,0.2)',
        'cyan-glow': '0 0 40px rgba(77,225,255,0.15)',
        'input': '0 0 0 1px rgba(77,225,255,0.2), 0 4px 20px rgba(0,0,0,0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      borderRadius: {
        'xl2': '1rem',
        'xl3': '1.25rem',
      },
    },
  },
  plugins: [],
}
