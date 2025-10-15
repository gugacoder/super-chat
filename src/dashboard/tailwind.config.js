/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8053BA',
        blue: {
          500: '#8053BA',
          600: '#8053BA',
          700: '#6b44a0',
        }
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
