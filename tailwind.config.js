/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0F766E", // Deep Green
        secondary: "#1E3A8A", // Ocean Blue
        accent: "#F97316", // Orange
        background: "#F8FAFC", // Light Gray
        textcolor: "#1F2933", // Dark Charcoal
      },
      fontFamily: {
        sans: ['Inter', 'Open Sans', 'sans-serif'],
        heading: ['Poppins', 'Montserrat', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
