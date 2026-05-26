/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0D0A07',
        mahogany: '#1C0F06',
        walnut: '#2E1A0E',
        cognac: '#7B3F1A',
        'gold-deep': '#A07820',
        'gold-true': '#C9A84C',
        'gold-bright': '#E8C96A',
        'gold-pale': '#F5E6B8',
        ivory: '#FAF3E0',
        cream: '#EDE0C8',
        smoke: '#C8B89A',
        ash: '#7A6A58',
        veg: '#4CAF6A',
        nonveg: '#D94F3D',
      },
      fontFamily: {
        royal: ['Cormorant Garamond', 'Georgia', 'serif'],
        clean: ['DM Sans', 'system-ui', 'sans-serif'],
        accent: ['Cinzel Decorative', 'serif'],
      },
      fontSize: {
        'hero': ['88px', { lineHeight: '1.05', letterSpacing: '0.12em' }],
        'hero-sm': ['48px', { lineHeight: '1.1', letterSpacing: '0.1em' }],
        'section': ['52px', { lineHeight: '1.15' }],
        'section-sm': ['36px', { lineHeight: '1.2' }],
      },
      backgroundImage: {
        'gold-shimmer': 'linear-gradient(90deg, #A07820, #E8C96A, #C9A84C, #A07820)',
      },
      backgroundSize: {
        '300': '300% auto',
      },
      animation: {
        'gold-shimmer': 'goldShimmer 4s linear infinite',
        'marquee': 'marquee 35s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'ken-burns-1': 'kenBurns1 12s ease-in-out infinite alternate',
        'ken-burns-2': 'kenBurns2 14s ease-in-out infinite alternate',
        'ken-burns-3': 'kenBurns3 16s ease-in-out infinite alternate',
        'count-up': 'countUp 0.3s ease-out',
      },
      keyframes: {
        goldShimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGold: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        kenBurns1: {
          '0%': { transform: 'scale(1) translateX(0px) translateY(0px)' },
          '100%': { transform: 'scale(1.12) translateX(-20px) translateY(-10px)' },
        },
        kenBurns2: {
          '0%': { transform: 'scale(1.08) translateX(15px) translateY(5px)' },
          '100%': { transform: 'scale(1) translateX(-10px) translateY(15px)' },
        },
        kenBurns3: {
          '0%': { transform: 'scale(1) translateX(-10px) translateY(10px)' },
          '100%': { transform: 'scale(1.1) translateX(20px) translateY(-5px)' },
        },
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce-gold': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      boxShadow: {
        'gold': '0 0 40px rgba(201, 168, 76, 0.08)',
        'gold-hover': '0 20px 60px rgba(201, 168, 76, 0.18)',
        'gold-glow': '0 0 80px rgba(201, 168, 76, 0.25)',
        'card': '0 4px 24px rgba(13, 10, 7, 0.6)',
      },
      backdropBlur: {
        'nav': '16px',
      },
    },
  },
  plugins: [],
}
