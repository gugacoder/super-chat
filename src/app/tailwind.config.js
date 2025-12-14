import { loadBrandColorsForTailwind } from './brand-utils.js'

const brandColors = loadBrandColorsForTailwind()

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: brandColors,
      ringColor: {
        interactive: 'var(--interactive-focus)',
      },
      boxShadow: {
        'focus-ring': '0 0 0 3px var(--interactive-focus-ring)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
