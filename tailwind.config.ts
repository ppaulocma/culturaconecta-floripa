import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta praiana/cultural de Floripa
        mar: "#1B6CA8", // azul-mar
        turquesa: "#2EC4B6", // turquesa
        areia: "#F6F1E7", // areia
        grafite: "#22333B", // grafite
        coral: "#FF6B5C", // destaque coral
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
      },
      boxShadow: {
        card: "0 6px 24px -8px rgba(34, 51, 59, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
