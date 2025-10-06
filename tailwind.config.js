/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        primaryPink: {
          400: '#f687b3',
          500: '#ed64a6',
          600: '#d53f8c',
        },
      },
    },
  },
  plugins: [],
};
