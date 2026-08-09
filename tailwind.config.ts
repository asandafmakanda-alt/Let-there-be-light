import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Strict 3-color system per client request: green, gold, and
        // off-white ONLY, each used as a single flat value everywhere
        // (no numbered shade scales). Use Tailwind's opacity modifier
        // (e.g. bg-forest/60) for layering/emphasis instead of a
        // different shade — that keeps every use the same underlying
        // color, just more or less transparent.
        forest: "#1E5940",
        gold: "#D4A72C",
        sand: "#FAF7F0",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      backgroundImage: {
        rays: "radial-gradient(circle at top left, rgba(212,167,44,0.15), transparent 60%)",
      },
      keyframes: {
        "hero-bop": {
          "0%, 100%": { transform: "scale(1.06) translateY(0)" },
          "50%": { transform: "scale(1.1) translateY(-1.5%)" },
        },
      },
      animation: {
        "hero-bop": "hero-bop 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
