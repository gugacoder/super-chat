/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8053BA',
          hover: '#6b44a0',
          light: '#9b7cc4',
          dark: '#7959a8',
        },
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
