/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",     // Microsoft Blue
        secondary: "#1E293B",   // Slate Grey
      },
    },
  },
  plugins: [],
};
