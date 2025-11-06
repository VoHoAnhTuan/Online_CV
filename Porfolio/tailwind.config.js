export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: '#f98e2b',
        secondary: '#f6f6f6'
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          md: '3rem',
        },
      }
    },
  },
  plugins: [],
}