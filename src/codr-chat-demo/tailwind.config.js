/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8053BA',
          hover: '#6b44a0',
          light: '#9b7cc4',
          dark: '#7959a8',
        }
      }
    },
  },
  plugins: [],
}
