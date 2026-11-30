/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ev: {
          dark: '#14532D',
          primary: '#16A34A',
          lime: '#B7F34A',
          bg: '#F8FAF8',
          text: '#17211B',
        }
      }
    },
  },
  plugins: [],
}
