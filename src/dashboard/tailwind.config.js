/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7566A0',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
