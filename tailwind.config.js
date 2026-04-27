/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Warm-charcoal base, not pure black — feels less harsh
        ink: {
          950: '#0d0d0c',
          900: '#121211',
          850: '#17171a',
          800: '#1c1c1f',
          700: '#262629',
          600: '#3a3a3e',
          500: '#5a5a60',
          400: '#86868d',
          300: '#a8a8af',
          200: '#d4d4d8',
          100: '#e8e8eb',
          50:  '#f5f5f3',
        },
        // Single warm amber accent — Ayu/Gruvbox-inspired
        amber: {
          DEFAULT: '#e8b86b',
          400: '#f0c989',
          500: '#e8b86b',
          600: '#d4a456',
          700: '#a87f3f',
        },
        // Subtle secondary for variety
        sage: {
          DEFAULT: '#7fa195',
          500: '#7fa195',
          600: '#658579',
        },
        // Status colors
        live: '#7fb069',
        warn: '#e8a868',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui'],
        sans: ['"Geist"', '"Inter"', 'ui-sans-serif', 'system-ui'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        'tightest': '-0.04em',
      },
      animation: {
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s ease-out forwards',
        'blink': 'blink 1.1s step-end infinite',
        'scan': 'scan 6s ease-in-out infinite',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.55', transform: 'scale(0.92)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'blink': {
          '0%, 50%': { opacity: '1' },
          '50.01%, 100%': { opacity: '0' },
        },
        'scan': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(4px)' },
        },
      },
      backgroundImage: {
        'grid': "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        'dot': "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '32px 32px',
        'dot': '20px 20px',
      },
    },
  },
  plugins: [],
}
