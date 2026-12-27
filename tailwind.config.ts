import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#102B46",
        gold: "#C9A44C",
        ivory: "#F5F1E8",
        safari: "#354D40",
        charcoal: "#252525",
        forest: "#354D40",
        cream: "#F5F1E8",
        sand: "#D8C7A3",
        terracotta: "#C9A44C",
      },
      fontFamily: {
        heading: ['var(--font-heading)', "Georgia", "serif"],
        sans: ['var(--font-body)', "Arial", "sans-serif"],
        serif: ['var(--font-heading)', "Georgia", "serif"],
      },
      boxShadow: { luxury: "0 18px 50px rgba(16,43,70,.12)", subtle: "0 8px 24px rgba(16,43,70,.08)" },
      letterSpacing: { luxury: ".18em" },
      keyframes: { cue: { "0%,100%": { transform: "translateY(0)", opacity: ".5" }, "50%": { transform: "translateY(8px)", opacity: "1" } } },
      animation: { cue: "cue 2.4s ease-in-out infinite" },
    },
  },
  plugins: [],
};
export default config;
