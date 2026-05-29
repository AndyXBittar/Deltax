/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#7B1C1C',         // The deep maroon from the site
          'red-light': '#9B2222',
          'red-dark': '#5C1414',
          // Light mode
          bg: '#FFFFFF',
          surface: '#F7F5F5',
          card: '#F2EEEE',
          border: '#E5DEDE',
          text: '#1A1A1A',
          muted: '#666666',
          // Dark mode (via CSS vars)
          'dark-bg': '#0D0D0D',
          'dark-surface': '#141414',
          'dark-card': '#1C1C1C',
          'dark-border': '#2A2A2A',
          'dark-text': '#F0EDED',
          'dark-muted': '#888888',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease forwards',
        'fade-in': 'fadeIn 0.6s ease forwards',
        'typewriter': 'typewriter 1.5s steps(12) forwards',
        'dash-draw': 'dashDraw 2s ease-in-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        typewriter: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        dashDraw: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
    },
  },
  plugins: [],
}
