/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // NOTE: Tailwind v4 ignores this file (no @config link in globals.css).
  // Font weight remapping lives in src/app/globals.css @theme block.
  // This file is kept for content path configuration only.
  theme: {
    extend: {},
  },
  plugins: [],
}