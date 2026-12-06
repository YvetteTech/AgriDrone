/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F6F1E8',
        paper: '#FCFAF5',
        charcoal: {
          DEFAULT: '#191817',
          soft: '#625E58',
        },
        gold: '#B08A4A',
        dust: '#D8D0C3',
        obsidian: '#111110',
        'warm-white': '#F2EDE4',
        burgundy: '#542F35',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
    },
  },
  plugins: [],
}
