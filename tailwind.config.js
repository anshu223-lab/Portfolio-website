/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0A0E14',
        surface: '#0F141F',
        elevated: '#161C29',
        border: {
          subtle: '#1E2635',
          DEFAULT: '#232C3D',
        },
        ink: {
          primary: '#E7E9EE',
          muted: '#8A93A6',
          faint: '#565F72',
        },
        signal: {
          DEFAULT: '#3FB950',
          dim: '#1F6D30',
        },
        electric: {
          DEFAULT: '#5B8CFF',
          soft: '#3D5FCC',
          glow: '#8AAFFF',
        },
        amber: {
          DEFAULT: '#E3B341',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(to right, rgba(230,233,238,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(230,233,238,0.04) 1px, transparent 1px)',
        'radial-glow':
          'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(91,140,255,0.16), transparent)',
      },
      backgroundSize: {
        grid: '44px 44px',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(91,140,255,0.15), 0 8px 30px rgba(91,140,255,0.08)',
        card: '0 1px 0 rgba(255,255,255,0.03) inset, 0 12px 30px rgba(0,0,0,0.35)',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        blink: 'blink 1s step-start infinite',
        floatSlow: 'floatSlow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
