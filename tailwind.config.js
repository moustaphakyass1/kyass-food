/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./**/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./**/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./**/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF6B00",
        secondary: "#1A1A1A",
      },
    },
  },
  plugins: [],
}