/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#040711",
        cyanGlow: "#22d3ee",
        neonGreen: "#34d399",
      },
      fontFamily: {
        display: ["var(--font-orbitron)", "sans-serif"],
        body: ["var(--font-space)", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 0 1px rgba(255,255,255,0.08), 0 20px 50px rgba(34,211,238,0.15)",
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.06) 0 1px, transparent 1px), radial-gradient(circle at 80% 60%, rgba(255,255,255,0.04) 0 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
