import type { Config } from "tailwindcss";

/**
 * Prohori design tokens.
 * Hex values mirror the CSS variables in globals.css. They are literal hex
 * (not var()) so Tailwind opacity modifiers like `bg-danger/10` work.
 * Never use pure #FFFFFF or #000000.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#0E8A7E",
        "brand-2": "#0A6B62",
        "brand-3": "#08514A",
        ink: "#0C3B38",
        "ink-2": "#0A2E2C",
        paper: "#FBFAF7",
        "paper-2": "#F0EEE8",
        accent: "#F2A516",
        soft: "#4F615E",
        "soft-light": "#BFD4D1",
        line: "#E2DED4",
        danger: "#C0392B",
        safe: "#2E7D5B",
      },
      fontFamily: {
        // Every stack falls back to Noto Sans Bengali so mixed Bangla/Latin
        // strings never render Bangla glyphs as boxes.
        display: ["var(--font-rubik)", "var(--font-bangla)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "var(--font-bangla)", "system-ui", "sans-serif"],
        bangla: ["var(--font-bangla)", "var(--font-inter)", "sans-serif"],
      },
      maxWidth: {
        phone: "390px",
      },
      keyframes: {
        wave: {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
        fill: {
          from: { width: "0%" },
          to: { width: "100%" },
        },
        rise: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        wave: "wave 0.9s ease-in-out infinite",
        fill: "fill 3s linear forwards",
        rise: "rise 0.35s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
