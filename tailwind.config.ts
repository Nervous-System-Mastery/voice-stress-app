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
        /* NSM Brand Colors */
        background: '#FFFFFF',
        surface: '#FAFAFA',
        border: '#E5E7EB',
        primary: '#2537da',
        'primary-dim': '#1e2cb8',
        accent: '#FFF176',
        'accent-soft': '#FFFDE7',
        muted: '#4B5563',
        foreground: '#333333',
      },
      fontFamily: {
        sans: ['Consolas', 'monospace'],
        mono: ['Consolas', 'monospace'],
      },
      borderRadius: {
        'nsm': '12px',
        'pill': '9999px',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
