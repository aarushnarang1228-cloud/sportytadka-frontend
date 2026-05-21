/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Primary brand — warm saffron gold
        brand: {
          50: "#fff8ed", 100: "#ffefd4", 200: "#ffdba8", 300: "#ffc170",
          400: "#ff9f37", 500: "#ff8510", 600: "#f06a06", 700: "#c74f07",
          800: "#9e3e0e", 900: "#7f350f",
          saffron: "#f59e0b",
        },
        // Surface — deep dark with blue undertone
        surface: {
          DEFAULT: "#07070d",
          50: "#f5f5f7", 100: "#e5e5ea", 200: "#c5c5ce", 300: "#9e9eab",
          400: "#6e6e7f", 500: "#4a4a5e", 600: "#2d2d3f", 700: "#1a1a2e",
          800: "#10101c", 900: "#07070d", 950: "#030306",
        },
        // Accent — electric cyan
        accent: { DEFAULT: "#00e5ff", dim: "#0097a7", glow: "#00e5ff33" },
        // Status
        live: "#ef4444",
        win: "#22c55e",
        draw: "#eab308",
        // Sport accent colors
        "sport-cricket": "#f59e0b",
        "sport-football": "#22c55e",
        "sport-tennis": "#eab308",
        "sport-f1": "#ef4444",
        "sport-nba": "#f97316",
      },
      fontFamily: {
        display: ['"DM Sans"', "system-ui", "sans-serif"],
        body: ['"DM Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "Menlo", "monospace"],
      },
      fontSize: {
        "hero": ["clamp(2.5rem, 6vw, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.04em" }],
        "title": ["clamp(1.5rem, 3vw, 2rem)", { lineHeight: "1.15", letterSpacing: "-0.025em" }],
        "score": ["clamp(1.75rem, 4vw, 3rem)", { lineHeight: "1", letterSpacing: "-0.03em", fontWeight: "700" }],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      backdropBlur: {
        xs: "2px",
        "2xl": "40px",
        "3xl": "64px",
      },
      boxShadow: {
        "glow-brand": "0 0 20px rgba(245, 158, 11, 0.15)",
        "glow-accent": "0 0 20px rgba(0, 229, 255, 0.15)",
        "glow-live": "0 0 20px rgba(239, 68, 68, 0.2)",
        "inner-light": "inset 0 1px 0 rgba(255,255,255,0.05)",
        "card": "0 2px 20px rgba(0,0,0,0.3), 0 0 1px rgba(255,255,255,0.05)",
        "card-hover": "0 8px 40px rgba(0,0,0,0.4), 0 0 1px rgba(255,255,255,0.08)",
        "elevated": "0 20px 60px rgba(0,0,0,0.5)",
      },
      animation: {
        "pulse-live": "pulse-live 2s ease-in-out infinite",
        "slide-up": "slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-down": "slide-down 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        "fade-in": "fade-in 0.5s ease-out",
        "fade-in-up": "fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        "scale-in": "scale-in 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        "score-pop": "score-pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
        "shimmer": "shimmer 2s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "border-flow": "border-flow 3s linear infinite",
      },
      keyframes: {
        "pulse-live": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.85)" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-down": {
          "0%": { opacity: "0", transform: "translateY(-12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "score-pop": {
          "0%": { transform: "scale(0.8)", opacity: "0.5" },
          "60%": { transform: "scale(1.08)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(245, 158, 11, 0.1)" },
          "50%": { boxShadow: "0 0 40px rgba(245, 158, 11, 0.25)" },
        },
        "border-flow": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(var(--tw-gradient-stops))",
        "shimmer-gradient": "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)",
        "glass-gradient": "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 100%)",
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.16, 1, 0.3, 1)",
        "bounce-out": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
