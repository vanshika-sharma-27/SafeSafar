/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        safe: "#16A34A",
        warning: "#EAB308",
        danger: "#DC2626",
      },
    },
  },
  plugins: [],
};