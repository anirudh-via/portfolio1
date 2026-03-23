/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          100: '#c8e2ff',
          400: '#7dd3fc',
          500: '#5b8def',
          700: '#2f5fb8',
        },
        ink: {
          900: '#0b1526',
          950: '#050b14',
        },
        sand: {
          50: '#f8f4ec',
          100: '#efe6d8',
          200: '#d9cfbf',
          300: '#b8ae9f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
