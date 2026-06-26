/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FFC801",
        accent: "#FF9932",
        dark: "#172B36",
        teal: "#114C5A",
        light: "#F1F6F4",
        mint: "#D9E8E2",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
