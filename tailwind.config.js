/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00B894', // Vert émeraude
        secondary: '#FFD166', // Jaune doux
        neutral: {
          light: '#FFFFFF', // Blanc pur
          dark: '#1E1E1E', // Noir doux
          gray: '#F4F4F4', // Gris clair très doux
        },
      },
    },
  },
  plugins: [],
}