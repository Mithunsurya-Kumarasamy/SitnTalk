/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cafe-charcoal': '#1A1A1A',
        'cafe-cream': '#FDFBF7',
        'cafe-offwhite': '#FAFAFA',
        'cafe-brown': '#3E2723',
        'cafe-beige': '#EFEBE4',
        'cafe-taupe': '#8D8177',
        'cafe-caramel': '#D17A22'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif']
      }
    },
  },
  plugins: [],
}
