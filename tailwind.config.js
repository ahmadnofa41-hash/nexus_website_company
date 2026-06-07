/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./assets/js/**/*.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        corporate: {
          blue: '#0052CC',
          dark: '#0A192F',
          light: '#F8FAFC',
          emerald: '#10B981'
        }
      }
    },
  },
  plugins: [],
}
