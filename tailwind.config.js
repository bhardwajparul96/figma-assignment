/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        background: "#0E0F14",
        card: "#1E1F25",
        accent: "#2B2C34",
      },
      boxShadow: {
        soft: "8px 8px 16px #0a0a0a, -8px -8px 16px #1c1c1c",
      },
    },
  },
  plugins: [],
};
