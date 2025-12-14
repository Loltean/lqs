/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{vue,js,ts}", "./content/**/*.{md,yml,json}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "sans-serif"],
      },
      colors: {
        lqs: {
          dark: "#020420",
          accent: "#2563eb",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
