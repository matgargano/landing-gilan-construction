/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4682b4',
        secondary: '#3c76a6',
        accent: '#569dd8',
        textdark: '#212142'
      }
    },
  },
  plugins: [],
}