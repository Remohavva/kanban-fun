/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          pink: '#FFD6E8',
          blue: '#C4E4FF',
          purple: '#E5D4FF',
          green: '#D4FFE5',
          yellow: '#FFF4D4',
          peach: '#FFE4D4',
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
