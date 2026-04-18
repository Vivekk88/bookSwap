/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Ye line ensure karti hai ki subfolders scan ho rahe hain
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FDFCF8",
        accent: "#2D3436",
        soft: "#E2E8F0",
        brand: "#6C5CE7"
      }
    },
  },
  plugins: [],
}