/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#0b1220",
          900: "#101a2e",
          800: "#182541",
          700: "#22335a",
        },
        steel: "#5b6b8c",
        alert: "#d97706",
      },
    },
  },
  plugins: [],
};
