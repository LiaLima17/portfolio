import type { Config } from "tailwindcss";

const spaceGrotesk = ["var(--font-space-grotesk)", "system-ui", "sans-serif"];

/**
 * Lê uma variável CSS no formato "R G B" (definidas em globals.css)
 * e ainda permite opacidade nas classes, por exemplo: bg-accent/20.
 */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Space Grotesk é a única família do site: sans e mono apontam para ela.
      fontFamily: {
        sans: spaceGrotesk,
        mono: spaceGrotesk,
      },
      // Cores com significado. Cada tema (claro/escuro) decide o valor de cada uma.
      colors: {
        void: token("bg"),
        bg: token("bg"),
        surface: token("surface"),
        fg: token("fg"),
        muted: token("fg-muted"),
        subtle: token("fg-subtle"),
        accent: token("accent"),
        "accent-2": token("accent-2"),
        success: token("success"),
        line: token("line"),
      },
      keyframes: {
        "modal-in": {
          "0%": { opacity: "0", transform: "translateY(16px) scale(0.97)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "rise-in": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.55", transform: "scale(0.8)" },
        },
      },
      animation: {
        "modal-in": "modal-in 0.28s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fade-in 0.25s ease-out both",
        "rise-in": "rise-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
        twinkle: "twinkle 3.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
