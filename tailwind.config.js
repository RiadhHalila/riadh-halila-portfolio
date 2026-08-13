/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#FAFAF7',
          soft: '#F1F0EA',
        },
        ink: {
          DEFAULT: '#12181F',
          soft: '#4A5568',
        },
        navy: {
          DEFAULT: '#0F1B2D',
          soft: '#182842',
          line: '#25324A',
        },
        ledger: {
          DEFAULT: '#1F6F5C',
          light: '#2E8C74',
          dark: '#154F41',
        },
        seal: {
          DEFAULT: '#C9A227',
          light: '#DDBE55',
        },
        slateline: '#8A94A6',
      },
      fontFamily: {
        display: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        content: '1180px',
      },
      backgroundImage: {
        'ledger-grid':
          'linear-gradient(to right, transparent 0, transparent calc(100% - 1px), var(--tw-grid-line) 100%), linear-gradient(to bottom, transparent 0, transparent calc(100% - 1px), var(--tw-grid-line) 100%)',
      },
    },
  },
  plugins: [],
}
