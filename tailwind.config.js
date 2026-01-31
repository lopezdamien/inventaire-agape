/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2185d0', // Semantic UI Blue
        secondary: '#f2711c', // Semantic UI Orange
        background: '#f9fafb', // Gray 50
        surface: '#ffffff',
      }
    },
  },
  plugins: [],
}
