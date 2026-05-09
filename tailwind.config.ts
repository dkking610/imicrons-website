import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#071411",
        forest: "#0f3d36",
        teal: "#0f766e",
        mint: "#ccfbf1",
        pearl: "#f6fbf8",
        gold: "#c7922b",
        coral: "#dc6b52"
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(15, 118, 110, 0.18)",
        soft: "0 18px 55px rgba(7, 20, 17, 0.10)"
      },
      backgroundImage: {
        "premium-radial":
          "radial-gradient(circle at 20% 20%, rgba(204, 251, 241, 0.95), transparent 32%), radial-gradient(circle at 86% 14%, rgba(199, 146, 43, 0.18), transparent 28%), linear-gradient(135deg, #fbfffd 0%, #eefaf6 54%, #ffffff 100%)"
      }
    }
  },
  plugins: []
};

export default config;
