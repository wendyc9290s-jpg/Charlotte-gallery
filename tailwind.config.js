/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garant"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ivory: '#f9f7f4',
        charcoal: '#1c1c1a',
        muted: '#8a8680',
        subtle: '#c8c4be',
      },
    },
  },
  plugins: [],
}
