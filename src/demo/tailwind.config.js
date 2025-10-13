/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7566a0',
        accent: '#ffde01',
        success: '#006400',
        warning: '#f44336',
        info: '#3f51b5',
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
      },
      fontWeight: {
        light: 300,
        regular: 400,
        medium: 500,
      },
      spacing: {
        'xxl': '80px',
      },
      borderRadius: {
        'pill': '24px',
      },
      boxShadow: {
        'sm': '0 2px 8px rgba(0,0,0,0.1)',
        'md': '0 2px 12px rgba(0,0,0,0.08)',
        'lg': '0 8px 24px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}
