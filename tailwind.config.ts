import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "rgb(var(--brand-navy) / <alpha-value>)",
        gold: "rgb(var(--brand-gold) / <alpha-value>)",
        ivory: "rgb(var(--brand-ivory) / <alpha-value>)",
        safari: "rgb(var(--brand-safari) / <alpha-value>)",
        charcoal: "rgb(var(--brand-charcoal) / <alpha-value>)",
        white: "rgb(var(--brand-white) / <alpha-value>)",
        forest: "rgb(var(--brand-safari) / <alpha-value>)",
        cream: "rgb(var(--brand-ivory) / <alpha-value>)",
        sand: "rgb(var(--brand-ivory) / <alpha-value>)",
        terracotta: "rgb(var(--brand-gold) / <alpha-value>)",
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
