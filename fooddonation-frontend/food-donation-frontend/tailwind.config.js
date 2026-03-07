/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#16a34a", // A nice food/eco-friendly green
        secondary: "#1e40af",
      }
    },
  },
  plugins: [],
}
