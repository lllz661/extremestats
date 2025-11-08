/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "Noto Sans", "sans-serif"],
      },
      colors: {
        brand: {
          50: '#f0f7ff',
          100: '#dceeff',
          200: '#b8dcff',
          300: '#8bc4ff',
          400: '#57a3ff',
          500: '#2f84ff',
          600: '#1f66db',
          700: '#184fb1',
          800: '#153f8b',
          900: '#13356f',
        }
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.1)'
      }
    },
  },
  plugins: [],
}
