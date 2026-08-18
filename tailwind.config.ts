import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F7F2E7",
        card: "#FFFFFF",
        ink: "#211C16",
        mutedBrown: "#786B58",
        oxblood: "#5A1E27",
        oxbloodLight: "#79303B",
        forest: "#26332B",
        gold: "#B08D3E",
        goldLight: "#D4B571",
        navy: "#0F1C30",
        navyLight: "#1B2C47",
        silver: "#B8C4D6",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-plex-sans)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      borderRadius: {
        snap: "999px",
      },
    },
  },
  plugins: [],
};
export default config;