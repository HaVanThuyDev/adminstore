/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#000000',
          secondary: '#09090D',
          tertiary: '#141418',
          card: 'rgba(14, 14, 18, 0.82)',
          hover: '#16161C',
        },
        primary: {
          DEFAULT: '#38BDF8',
          hover: '#0EA5E9',
          light: '#6CE5FF',
          glow: 'rgba(108, 229, 255, 0.35)',
        },
        accent: {
          DEFAULT: '#6CE5FF',
          hover: '#38BDF8',
          light: '#A5F3FC',
          glow: 'rgba(108, 229, 255, 0.4)',
        },
        text: {
          main: '#FFFFFF',
          muted: '#A1A1AA',
          dark: '#71717A',
        },
        border: {
          DEFAULT: 'rgba(255, 255, 255, 0.12)',
          light: 'rgba(255, 255, 255, 0.18)',
          glow: 'rgba(108, 229, 255, 0.45)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        hero: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-primary': '0 0 25px -3px rgba(99, 102, 241, 0.45)',
        'glow-accent': '0 0 25px -3px rgba(34, 211, 238, 0.45)',
        'glow-subtle': '0 0 15px -2px rgba(99, 102, 241, 0.25)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(circle at 50% 30%, rgba(99, 102, 241, 0.08) 0%, rgba(34, 211, 238, 0.06) 50%, transparent 70%)',
        'tech-card': 'linear-gradient(135deg, rgba(99, 102, 241, 0.03) 0%, rgba(34, 211, 238, 0.02) 100%)',
        'cyber-grid': 'radial-gradient(rgba(99, 102, 241, 0.15) 1px, transparent 1px)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse': 'floatReverse 7s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(10px)' },
        },
        glowPulse: {
          '0%': { opacity: '0.4' },
          '100%': { opacity: '0.85' },
        },
      },
    },
  },
  plugins: [],
};
