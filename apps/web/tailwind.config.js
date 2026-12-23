/** @type {import('tailwindcss').Config} */
// Default Tailwind theme; the design uses arbitrary values (e.g. text-[#CFE7EA]) and
// shared class strings from src/lib/theme.js.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: { backgroundImage: { fabric: "var(--fabric)" } } }, // burgundy weave, see styles/burgundy.css
  plugins: [],
};
