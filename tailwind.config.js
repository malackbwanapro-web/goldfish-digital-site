/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "var(--bg-primary)",
          surface: "var(--bg-surface)",
          text: "var(--text-core)",
          accent: "var(--accent-gold)",
          accentDark: "#C94308",
          tangerine: "#F25C19",
          amber: "#F9A825",
          obsidian: "#111318",
          cream: "#F4EAD9",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
      lineHeight: {
        'tight-hero': '1.1',
      },
      letterSpacing: {
        'tight-heading': '-0.02em',
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
