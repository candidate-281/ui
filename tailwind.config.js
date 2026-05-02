/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./cases.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hmcts-blue': '#005ea5',
      }
    },
  },
  plugins: [],
}