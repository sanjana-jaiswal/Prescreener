/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#1A1310',
          surface: '#241C18',
          surfaceLight: '#2F2520',
          primary: '#E8A33D',
          secondary: '#C9704B',
          text: '#F5EDE4',
          muted: '#A89A8C',
          border: '#332722',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}