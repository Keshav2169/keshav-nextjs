import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A192F',
          light: '#112240',
        },
        brand: {
          blue: '#2563EB',
          cyan: '#06B6D4',
          whatsapp: '#25D366',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Inter',
          'system-ui',
          'sans-serif',
        ],
      },
      animation: {
        'marquee': 'marquee 80s linear infinite',
        'marquee-slow': 'marquee-slow 160s linear infinite',
        'fade-up': 'fade-up 0.8s ease-out forwards',
        'slide-right': 'slide-right 0.8s ease-out forwards',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-slow': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-right': {
          from: { opacity: '0', transform: 'translateX(32px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
      boxShadow: {
        'glow-blue': '0 0 30px rgba(37,99,235,0.4)',
        'glow-green': '0 0 20px rgba(37,211,102,0.4)',
        'card': '0 4px 24px rgba(0,0,0,0.08)',
        'card-hover': '0 20px 60px rgba(0,0,0,0.12)',
      },
      backgroundImage: {
        'grid-dark': "linear-gradient(to right, #4f4f4f2e 1px, transparent 1px), linear-gradient(to bottom, #4f4f4f2e 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '4rem 4rem',
      },
    },
  },
  plugins: [],
};

export default config;
